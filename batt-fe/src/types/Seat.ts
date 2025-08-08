export interface Seat {
  bookingNumber: number;
  seatNumber: string;
  grade: "VIP" | "R" | "S" | "A" | "B";
  price: number;
}
