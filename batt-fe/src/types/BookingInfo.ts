import type { Seat } from "./Seat";

export interface BookingInfo {
  performance: string;
  date: string;
  time: string;
  theater: string;
  selectedSeats: Seat[];
  price: number;
  scheduleId: number;
}
