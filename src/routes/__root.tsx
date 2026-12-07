import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { ProfileContext } from "../contexts/ProfileContext";
import { Header } from "../components/Header";
import type { QueryClient } from "@tanstack/react-query";
import { restoreSession } from "../lib/auth";
import { useAuth } from "../store/auth";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    beforeLoad: () => restoreSession(), //새로고침 직후 한번
    component: RootLayout,
    notFoundComponent: () => <p className="px-12 pt-32">404 Not Found</p>,
  }
);

function RootLayout() {
  const user = useAuth((s) => s.user);
  return (
    <ProfileContext
      value={{
        name: user?.email ?? "게스트",
        color: user ? "bg-sky-500" : "bg-zinc-500",
      }}
    >
      <Header />
      <Outlet />
    </ProfileContext>
  );
}
