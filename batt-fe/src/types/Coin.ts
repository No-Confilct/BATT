export interface Coin {
  id: number;
  amount: number;
  description: string;
  status: "EARNED" | "SPENT";
  remainCoin: number;
  logCreatedAt: string;
}
