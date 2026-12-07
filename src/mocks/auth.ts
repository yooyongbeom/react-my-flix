import { decodeJwt, jwtVerify, SignJWT } from "jose";
import { delay, http, HttpResponse } from "msw";
import type { User } from "../store/auth";

// 가짜 서버 설정
const SECRET = new TextEncoder().encode("mock-only-secret-at-least-32-bytes!");
const ISSUER = "my-flix-api";
const AUDIENCE = "my-flix-web";
const ACCESS_TTL = "1m"; // 갱신을 보기위해 짧게
const REFRESH_TTL_SEC = 60 * 60 * 24 * 7; // 7일

const users = [
  {
    email: "demo@myflix.dev",
    password: "password1234",
    name: "데모",
    plan: "프리미엄",
  },
];

// 가짜 DB
type RefreshRow = { email: string; family: string };
const DB_KEY = "mock-refresh-tokens";
const readDb = (): Record<string, RefreshRow> =>
  JSON.parse(localStorage.getItem(DB_KEY) ?? "{}");

const writeDb = (db: Record<string, RefreshRow>) =>
  localStorage.setItem(DB_KEY, JSON.stringify(db));

const dropFamily = (family: string) =>
  writeDb(
    Object.fromEntries(
      Object.entries(readDb()).filter(([, r]) => r.family !== family),
    ),
  );

const toUser = (u: (typeof users)[number]): User => ({
  email: u.email,
  name: u.name,
});

const signAccess = (user: User) =>
  new SignJWT({ name: user.name })
    .setProtectedHeader({
      alg: "HS256",
      typ: "JWT",
    })
    .setSubject(user.email)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(ACCESS_TTL)
    .sign(SECRET);

const issuRefresh = async (
  email: string,
  family: string = crypto.randomUUID(),
) => {
  const jti = crypto.randomUUID();
  writeDb({ ...readDb(), [jti]: { email, family } });
  const token = await new SignJWT({ family })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setSubject(email)
    .setJti(jti)
    .setExpirationTime(`${REFRESH_TTL_SEC}s`)
    .sign(SECRET);
  return `refresh_token=${token}; path=/api/auth; Max-Age=${REFRESH_TTL_SEC}; HttpOnly; Secure; SameSite=Strict`;
};

const clearCookie =
  "refresh_token=; Path=/api/auth; Max-Age=0; HttpOnly; Secure; SameSite=Strict";

const unauthorized = (message: string, headers?: HeadersInit) =>
  HttpResponse.json({ message }, { status: 401, headers });

export const authHandlers = [
  http.post("/api/auth/login", async ({ request }) => {
    await delay(600);
    const { email, password } = (await request.json()) as {
      email: string;
      password: string;
    };
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!found) {
      return unauthorized("이메일 또는 비밀번호가 올바르지 않아요.");
    }

    const user = toUser(found);
    return HttpResponse.json(
      { accessToken: await signAccess(user), user },
      { headers: { "Set-Cookie": await issuRefresh(user.email) } },
    );
  }),

  http.post("/api/auth/refresh", async ({ request, cookies }) => {
    await delay(200);

    // CSRF 방어: 쿠키는 브라우저가 자동으로 붙임, MY-FLIX 앱만 붙이는 헤더 확인
    if (request.headers.get("X-Requested-With") !== "fetch") {
      return HttpResponse.json(
        { message: "허용되지 않은 요청" },
        { status: 403 },
      );
    }

    const token = cookies.refresh_token;
    if (!token) {
      return unauthorized("로그인 필요!!!");
    }

    try {
      const { payload } = await jwtVerify<{ family: string }>(token, SECRET, {
        algorithms: ["HS256"],
      });
      const db = readDb();
      const row = payload.jti ? db[payload.jti] : undefined;
      if (!row) {
        // 이미 쓴 refresh 토큰이 또 왔으면 탈취 의심 모두 폐기
        dropFamily(payload.family);
        return unauthorized("다시 로그인하세요.", {
          "Set-Cookie": clearCookie,
        });
      }
      delete db[payload.jti!];
      writeDb(db);
      const user = toUser(users.find((u) => u.email === row.email)!);
      return HttpResponse.json(
        { accessToken: await signAccess(user), user },
        {
          headers: { "Set-Cookie": await issuRefresh(user.email, row.family) },
        },
      );
    } catch {
      return unauthorized("다시 로그인하세요.", { "Set-Cookie": clearCookie });
    }
  }),

  http.post("/api/auth/logout", async ({ cookies }) => {
    const token = cookies.refresh_token;
    if (token) {
      try {
        const { payload } = await jwtVerify<{ family: string }>(token, SECRET, {
          algorithms: ["HS256"],
        });
        dropFamily(payload.family);
      } catch {
        // 만료된 토큰이어도 쿠키 지움
      }
    }

    return new HttpResponse(null, {
      status: 204,
      headers: { "Set-Cookie": clearCookie },
    });
  }),

  // 나머지 /api/* 요청 토큰 검사
  http.all("/api/*", async ({ request }) => {
    const header = request.headers.get("Authorization");
    if (!header?.startsWith("Bearer ")) {
      return unauthorized("로그인 필요!!!", { "WWW-Authenticate": "Bearer" });
    }

    try {
      await jwtVerify(header.slice(7), SECRET, {
        algorithms: ["HS256"],
        issuer: ISSUER,
        audience: AUDIENCE,
      });
    } catch {
      return unauthorized("토큰이 만료됐거나 올바르지 않음!!!", {
        "WWW-Authenticate": 'Bearer error="invalid_token"',
      });
    }
  }),

  // 토큰이 있어야 볼 수 있는 API
  http.get("/api/me", ({ request }) => {
    const { sub } = decodeJwt(request.headers.get("Authorization")!.slice(7));
    const u = users.find((x) => x.email === sub)!;
    return HttpResponse.json({ email: u.email, name: u.name, plan: u.plan });
  }),
];
