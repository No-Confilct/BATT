import type { Seat } from "./Seat";
import type { Payment } from "./Payment";

export interface BookingDetail {
  id: number;
  posterImageUrl: string;
  title: string;
  venueName: string;
  bookingNumber: string;
  bookingCreatedAt: string;
  showDate: string;
  cancellationDeadline: string;
  memberName: string;
  status: string;
  paymentMethod: string;
  totalAmount: number;
  seatCount: number;
  seatDetails: Seat[];
}
