import { createContext } from "react";

export type Profile = { name: string; color: string };
export const ProfileContext = createContext<Profile>({
  name: "게스트",
  color: "bg-zinc-500",
});
