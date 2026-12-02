import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { ProfileContext } from "../contexts/ProfileContext";
import { Header } from "../components/Header";
import type { QueryClient } from "@tanstack/react-query";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    component: RootLayout,
    notFoundComponent: () => <p className="px-12 pt-32">404 Not Found</p>,
  }
);

function RootLayout() {
  return (
    <ProfileContext value={{ name: "나", color: "bg-sky-500" }}>
      <Header />
      <Outlet />
    </ProfileContext>
  );
}
