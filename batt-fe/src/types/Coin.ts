export interface Coin {
  id: number;
  amount: number;
  description: string;
  status: "EARNED" | "SPENT";
  remainingCoin: number;
  logCreatedAt: string;
}
