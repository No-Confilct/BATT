import type { SeatCoordinate } from "../../types/SeatCoordinate.ts";
import apiClient from "../axios.ts";

const axios = apiClient;

interface SeatApiResponse {
  seatId: number;
  number: string;
  grade: string;
  price: number;
  x: string | number;
  y: string | number;
  status: string;
  heldByUserId: string | null;
}
interface SeatHoldApiResponse {
  heldSeatIds: number[];
  failedSeatIds: number[];
  holdExpiresAt: string;
}
const resToSeat = (apiRes: SeatApiResponse): SeatCoordinate => {
  const seatCoordinate = {
    id: apiRes.seatId,
    seat: {
      seatId: apiRes.seatId,
      seatNumber: apiRes.number,
      grade: apiRes.grade as "VIP" | "R" | "S" | "A" | "B",
      price: apiRes.price,
      bookingNumber: "",
    },
    x: typeof apiRes.x === "string" ? parseInt(apiRes.x, 10) : apiRes.x,
    y: typeof apiRes.y === "string" ? parseInt(apiRes.y, 10) : apiRes.y,
    status: apiRes.status as "AVAILABLE" | "RESERVED",
  };
  
  console.log("Converted seat:", seatCoordinate); // 디버깅용
  return seatCoordinate;
};

export async function getSeats(scheduleId: number) {
  console.log("Fetching seats for scheduleId:", scheduleId); // 디버깅용
  const res = await axios.get<SeatApiResponse[]>(
    `/api/v1/performance-schedules/${scheduleId}/seats`,
  );
  console.log("Raw API response:", res.data); // 디버깅용
  const convertedSeats = res.data.map(resToSeat);
  console.log("Converted seats:", convertedSeats); // 디버깅용
  return convertedSeats;
}

export async function holdSeats(
  scheduleId: number,
  memberId: number,
  seats: number[],
) {
  const res = await axios.post<SeatHoldApiResponse>(
    `/api/v1/performance-schedules/${scheduleId}/seats/hold/${memberId}`,
    { seatIds: seats },
  );
  return res.data;
}

export async function createOrderId() {
  const res = await axios.get<{ reservationId: string }>(
    "/api/v1/bookings/snowflake/generate",
  );
  return res.data.reservationId;
}
