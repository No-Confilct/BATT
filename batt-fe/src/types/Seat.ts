export interface Seat {
  id: string;
  floor: number;
  seatRow: string;
  seatNumber: number;
  grade: "VIP" | "R" | "S" | "A" | "B";
  number: string; // 임시 나중에 삭제
  price: number;
  x: number;
  y: number;
  status: "AVAILABLE" | "RESERVED";
}
