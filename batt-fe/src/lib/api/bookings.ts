import apiClient from "../axios";
import type { BookingListPage } from "../../types/BookingListPage";
import type { BookingDetail } from "../../types/BookingDetail";

interface FetchBookingsParams {
  memberId: number;
  page: number;
  size: number;
}

export const fetchBookings = async ({
  memberId,
  page,
  size,
}: FetchBookingsParams): Promise<BookingListPage> => {
  const { data } = await apiClient.get(
    `/api/v1/bookings?memberId=${memberId}&page=${page}&size=${size}`,
  );
  return data;
};

interface FetchBookingDetailParams {
  memberId: number;
  bookingId: number;
}

export const fetchBookingDetail = async ({
  memberId,
  bookingId,
}: FetchBookingDetailParams): Promise<BookingDetail> => {
  const { data } = await apiClient.get(
    `/api/v1/bookings?memberId=${memberId}&bookingId=${bookingId}`,
  );
  return data;
};
