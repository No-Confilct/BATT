import type { Seat } from "./Seat";

export interface BookingDetail {
  posterImageUrl: string;
  title: string;
  venueName: string;
  orderId: string;
  bookingCreatedAt: string;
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
