import { create } from "zustand";

interface AuthState {
  accessToken: string;
  memberId: number;
  coin: number;
  setAccessToken: (token: string) => void;
  setMemberId: (memberId: number) => void;
  setCoin: (coin: number) => void;
  clearAccessToken: () => void;
}

export const useAuthStore = create<AuthState>(
    (set) => ({
      accessToken: localStorage.getItem("accessToken") || "",
      memberId: parseInt(localStorage.getItem("memberId") || "0"),
      coin: parseInt(localStorage.getItem("coin") || "0"),
      setAccessToken: (token) => {
        localStorage.setItem("accessToken", token);
        set({ accessToken: token });
      },
      setMemberId: (memberId) => {
        localStorage.setItem("memberId", memberId.toString()); 
        set({ memberId });
      },
      setCoin: (coin) => {
        localStorage.setItem("coin", coin.toString())
        set({ coin });
      },
      clearAccessToken: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("memberId");
        localStorage.removeItem("coin");
        set({ accessToken: "", memberId: 0, coin: 0 })
      },
    }),
);
