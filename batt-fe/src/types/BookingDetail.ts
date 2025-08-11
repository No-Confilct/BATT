import type { Seat } from "./Seat";

export interface BookingDetail {
  posterImageUrl: string;
  title: string;
  venueName: string;
  orderId: string;
  bookingCreatedAt: number; // timestamp로 변경
  performanceDate: string;
  performanceTime: string;
  cancellationDeadline: string;
  memberName: string;
  status: string;
  paymentMethod: string;
  totalAmount: number;
  seatCount: number;
  seatDetails: Seat[];
}
