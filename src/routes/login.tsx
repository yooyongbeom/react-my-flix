import { createFileRoute, useNavigate } from "@tanstack/react-router";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { login } from "../lib/auth";

const loginSchema = z.object({
  email: z.email("올바른 이메일을 입력하세요."),
  password: z.string().min(8, "비밀번호는 8자 이상이에요."),
});

type LoginValues = z.infer<typeof loginSchema>;

const safePath = z
  .string()
  .refine((s) => s.startsWith("/") && !s.startsWith("//"));

export const Route = createFileRoute("/login")({
  validateSearch: z.object({ redirect: safePath.catch("/") }),
  component: LoginPage,
});

function LoginPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmmit = async (values: LoginValues) => {
    try {
      await login(values.email, values.password);
    } catch (e) {
      setError("root", {
        message: e instanceof Error ? e.message : "로그인에 실패했어요",
      });
      return;
    }

    await navigate({ to: redirect });
  };

  return (
    <main className="grid min-h-screen place-items-center px-6">
      <title>로그인 | MY-FLIX</title>
      <form
        onSubmit={handleSubmit(onSubmmit)}
        className="flex w-full max-w-sm flex-col gap-4 rounded-lg bg-black/70 p-8"
      >
        <h1 className="text-3xl font-bold">로그인</h1>
        <input
          {...register("email")}
          placeholder="이메일"
          autoComplete="username"
          className="rounded bg-zinc-800 px-4 py-3"
        />
        {errors.email && (
          <p className="-mt-2 text-sm text-brand">{errors.email.message}</p>
        )}
        <input
          {...register("password")}
          type="password"
          placeholder="비밀번호"
          autoComplete="current-password"
          className="rounded bg-zinc-800 px-4 py-3"
        />
        {errors.password && (
          <p className="-mt-2 text-sm text-brand">{errors.password.message}</p>
        )}
        {errors.root && (
          <p role="alert" className="text-sm text-brand">
            {errors.root.message}
          </p>
        )}
        <button
          disabled={isSubmitting}
          className="rounded bg-brand py-3 font-bold disabled:opacity-50"
        >
          {isSubmitting ? "로그인 중..." : "로그인"}
        </button>
        <p className="text-xs text-white/50">
          데모 계정: demo@myflix.dev / password1234
        </p>
      </form>
    </main>
  );
}
