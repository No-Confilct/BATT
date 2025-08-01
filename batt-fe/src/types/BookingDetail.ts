import type { Seat } from "./Seat";

export interface BookingDetail {
  posterImageUrl: string;
  title: string;
  venueName: string;
  bookingNumber: string;
  bookingCreatedAt: string;
  showDate: string;
  cancellationDeadline: string | null;
  memberName: string;
  status: string;
  paymentMethod: string;
  totalAmount: number;
  seatCount: number;
  seatDetails: Seat[];
}
