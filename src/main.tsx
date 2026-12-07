import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useAuth } from "./store/auth.ts";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 1000 * 60 * 5 } }, // 5분동안은 재요청 안함
});

const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: "intent", // Link에 마우스를 올리면 그 페이지 loader를 미리 실행
});

useAuth.subscribe((state, prev) => {
  if (prev.user && !state.user) {
    queryClient.removeQueries({ queryKey: ["me"] });
    router.invalidate();
  }
});

const enableMoking = async () => {
  const { worker } = await import("./mocks/browser");
  await worker.start({ onUnhandledFrame: "bypass" });
};

declare module "@tanstack/react-router" {
  // TanStack Router 라이브러리의 타입에
  interface Register {
    // Register라는 빈 칸에
    router: typeof router; // "내 router의 타입"을 덧붙인다
  }
}

enableMoking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools />
      </QueryClientProvider>
    </StrictMode>
  );
});
