import z from "zod";
import { useAuth } from "../store/auth";

// 서버 응답은 외부 데이터라 as로 하지않고 zod로 검사
const AuthResponseSchema = z.object({
  accessToken: z.string(),
  user: z.object({ email: z.string(), name: z.string() }),
});
const ErrorBodySchema = z.object({ message: z.string() });

const post = (path: string, body?: unknown) =>
  fetch(`/api/auth${path}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "fetch",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

export const login = async (email: string, password: string): Promise<void> => {
  const res = await post("/login", { email, password });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const error = ErrorBodySchema.safeParse(data);
    throw new Error(
      error.success ? error.data.message : "로그인에 실패했어요."
    );
  }
  const { accessToken, user } = AuthResponseSchema.parse(data); // 모양이 다르면 여기서 바로 에러
  useAuth.getState().setSession(user, accessToken);
};

let refreshing: Promise<string | null> | null = null;

export const refreshAccessToken = (): Promise<string | null> => {
  refreshing ??= navigator.locks
    .request("auth-refresh", async () => {
      const res = await post("/refresh").catch(() => null);
      if (!res?.ok) {
        useAuth.getState().clear();
        return null;
      }

      const { accessToken, user } = AuthResponseSchema.parse(await res.json());
      useAuth.getState().setSession(user, accessToken);
      return accessToken;
    })
    .finally(() => {
      refreshing = null;
    });

  return refreshing;
};

// 페이지를 처음 열때 한번만
let restoring: Promise<string | null> | null = null;
export const restoreSession = () => (restoring ??= refreshAccessToken());

const channel = new BroadcastChannel("auth");
channel.onmessage = (e) => {
  if (e.data === "logout") {
    useAuth.getState().clear();
  }
};

export const logout = async () => {
  await post("/logout").catch(() => {});
  useAuth.getState().clear();
  channel.postMessage("logout");
};
