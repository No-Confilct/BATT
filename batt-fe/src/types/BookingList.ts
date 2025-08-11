export interface BookingList {
  bookingId: number;
  title: string;
  orderId: string;
  performanceDate: string;
  seatCount: number;
  venueName: string;
  status: string;
  bookingCreatedAt: number; // timestamp로 변경
}
