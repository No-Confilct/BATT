import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../types/User";

interface AuthState {
  accessToken: string;
  user: User | null;
  setAccessToken: (token: string) => void;
  setUser: (user: User) => void;
  clearAccessToken: () => void;
}

export const useAuthStore = create(
  persist<AuthState>(
    (set) => ({
      accessToken: "",
      user: {
        id: 1,
        name: "임시 사용자",
        sex: "UNKNOWN",
        birth: "2000-01-01",
        phoneNumber: "010-0000-0000",
        email: "temp-user@example.com",
        providerType: "KAKAO",
      },
      setAccessToken: (token) => set({ accessToken: token }),
      setUser: (user) => set({ user }),
      clearAccessToken: () => set({ accessToken: "", user: null }),
    }),
    {
      name: "auth-storage-v2", // 로컬 스토리지 키 이름 변경
    },
  ),
);
