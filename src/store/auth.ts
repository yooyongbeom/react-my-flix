import { create } from "zustand";

export type User = { email: string; name: string };

type AuthStore = {
  user: User | null;
  accessToken: string | null;
  setSession: (user: User, accessToken: string) => void;
  clear: () => void;
};

// persist 없음: 토큰은 메모리에만. 새로고침하면 refresh 쿠키로 다시 받음
export const useAuth = create<AuthStore>()((set) => ({
  user: null,
  accessToken: null,
  setSession: (user, accessToken) => set({ user, accessToken }),
  clear: () => set({ user: null, accessToken: null }),
}));
