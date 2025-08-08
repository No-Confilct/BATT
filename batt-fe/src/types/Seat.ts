export interface Seat {
  bookingNumber: number;
  number: string;
  grade: "VIP" | "R" | "S" | "A" | "B";
  price: number;
}
