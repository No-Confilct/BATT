import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  accessToken: string;
  memberId: number;
  coin: number;
  setAccessToken: (token: string) => void;
  setMemberId: (memberId: number) => void;
  setCoin: (coin: number) => void;
  clearAccessToken: () => void;
}

export const useAuthStore = create(
  persist<AuthState>(
    (set) => ({
      accessToken: "",
      memberId: 0,
      coin: 0,
      setAccessToken: (token) => set({ accessToken: token }),
      setMemberId: (memberId) => set({ memberId }),
      setCoin: (coin) => set({ coin }),
      clearAccessToken: () => set({ accessToken: "", memberId: 0, coin: 0 }),
    }),
    {
      name: "auth-storage",
    },
  ),
);
