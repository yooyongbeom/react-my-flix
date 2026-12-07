import z from "zod";
import { useAuth } from "../store/auth";
import { refreshAccessToken } from "./auth";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// 내부서버 요청만 이 함수 사용 외부(TMDB) 요청은 사용하지 않음
const send = async (path: string, init?: RequestInit) => {
  const token = useAuth.getState().accessToken;
  try {
    return await fetch(`/api${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...init?.headers,
      },
    });
  } catch {
    throw new ApiError(0, "서버에 연결할 수 없어요.");
  }
};

const ErrorBodySchema = z.object({ message: z.string() });

// 응답 모양을 zod 스키마로 받아서 검사
export const api = async <S extends z.ZodType>(
  path: string,
  schema: S,
  init?: RequestInit
): Promise<z.infer<S>> => {
  let res = await send(path, init);
  if (res.status === 401) {
    const token = await refreshAccessToken();
    if (!token) {
      throw new ApiError(401, "로그인이 만료됐어요. 다시 로그인하세요.");
    }

    res = await send(path, init); // 새 토큰으로 다시
  }

  const body: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const error = ErrorBodySchema.safeParse(body);
    throw new ApiError(
      res.status,
      error.success ? error.data.message : `요청에 실패했어요 (${res.status})`
    );
  }

  return schema.parse(body);
};
