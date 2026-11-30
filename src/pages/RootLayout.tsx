import { ProfileContext } from "../contexts/ProfileContext";
import { Header } from "../components/Header";
import { Outlet } from "react-router";

export const RootLayout = () => {
  return (
    <ProfileContext value={{ name: "나", color: "bg-sky-500" }}>
      <Header />
      <Outlet />
    </ProfileContext>
  );
};
