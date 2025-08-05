import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  accessToken: string;
  setAccessToken: (token: string) => void;
  clearAccessToken: () => void;
}

export const useAuthStore = create(
  persist<AuthState>(
    (set) => ({
      accessToken: "",
      setAccessToken: (token) => set({ accessToken: token }),
      clearAccessToken: () => set({ accessToken: "" }),
    }),
    {
      name: "auth-storage",
    },
  ),
);
