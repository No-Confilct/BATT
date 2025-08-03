export interface Transfer {
  id: number;
  ramainTime: string;
  currrentHighestBid: number;
  price: number;
  showTime: string;
  showDate: string;
  seatNumber: string;
  status: "SCHEDULED" | "OPENED" | "ENDED";
}
