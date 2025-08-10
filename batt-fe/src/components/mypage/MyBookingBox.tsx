import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import styles from "../../styles/MyBookingBox.module.css";
import type { BookingListPage } from "../../types/BookingListPage";
import { fetchBookings } from "../../lib/api/bookings";
import { useAuthStore } from "../../stores/authStore";

const MyBookingBox: React.FC = () => {
  const [page, setPage] = useState(0);
  const navigate = useNavigate();
  const { memberId } = useAuthStore();
  const pageSize = 10;

  const formatDate = (
    dateValue: string | Date | number | null | undefined,
  ): string => {
    if (!dateValue) return "-";

    try {
      if (typeof dateValue === "number") {
        let timestampMs = dateValue;
        if (dateValue < 10000000000) {
          timestampMs = dateValue * 1000;
        }

        const date = new Date(timestampMs);
        if (isNaN(date.getTime())) {
          return "-";
        }

        return date.toISOString().split("T")[0];
      }

      if (typeof dateValue === "string") {
        if (dateValue.includes("T")) {
          return dateValue.split("T")[0];
        }
        return dateValue;
      }

      if (dateValue instanceof Date) {
        return dateValue.toISOString().split("T")[0];
      }

      return "-";
    } catch {
      return "-";
    }
  };

  const {
    data: bookingData,
    isLoading,
    isError,
    error,
  } = useQuery<BookingListPage, Error>({
    queryKey: ["bookings", memberId, page],
    queryFn: () => {
      if (!memberId) throw new Error("사용자 정보가 없습니다.");
      return fetchBookings({ memberId, page, size: pageSize });
    },
    enabled: !!memberId,
    placeholderData: (previousData) => previousData,
  });

  const handleRowClick = (bookingId: number | string) => {
    const validBookingId =
      typeof bookingId === "number" && !isNaN(bookingId)
        ? bookingId
        : typeof bookingId === "string" && !isNaN(Number(bookingId))
          ? Number(bookingId)
          : null;

    if (!validBookingId) {
      alert("예매 정보를 불러올 수 없습니다.");
      return;
    }

    navigate(`/mypage/bookings/${validBookingId}`);
  };

  const renderPageNumbers = () => {
    if (!bookingData) return null;
    const pageNumbers = [];
    for (let i = 0; i < bookingData.pageInfo.totalPages; i++) {
      pageNumbers.push(
        <span
          key={i}
          onClick={() => setPage(i)}
          className={page === i ? styles.activePage : ""}
        >
          {i + 1}
        </span>,
      );
    }
    return pageNumbers;
  };

  if (isLoading) return <div>로딩 중...</div>;
  if (isError) return <div>에러: {error.message}</div>;
  if (!bookingData) return <div>예매 내역을 불러올 수 없습니다.</div>;

  // 예매 내역이 비어있는 경우
  if (bookingData.bookings.length === 0) {
    return (
      <div className={styles.box}>
        <div className={styles.emptyState}>
          <p>아직 예매 내역이 없습니다!</p>
          <p>첫 공연을 예매해보세요 🎭</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.box}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>순서</th>
            <th>예매일</th>
            <th>예매번호</th>
            <th>공연명</th>
            <th>관람일</th>
            <th>매수</th>
            <th>상태</th>
          </tr>
        </thead>
        <tbody>
          {bookingData.bookings.map((booking, index) => (
            <tr
              key={booking.bookingId || index}
              onClick={() => handleRowClick(booking.bookingId)}
              className={styles.clickableRow}
            >
              <td>{page * pageSize + index + 1}</td>
              <td>{formatDate(booking.bookingCreatedAt)}</td>
              <td>{booking.orderId}</td>
              <td>{booking.title}</td>
              <td>{booking.performanceDate}</td>
              <td>{booking.seatCount}매</td>
              <td>
                <span
                  className={
                    booking.status === "CANCELLED" ? styles.cancelled : ""
                  }
                >
                  {booking.status === "CONFIRMED" ? "예매완료" : "취소"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.pagination}>
        <span onClick={() => setPage((prev) => Math.max(prev - 1, 0))}>
          &lt;
        </span>
        {renderPageNumbers()}
        <span
          onClick={() =>
            setPage((prev) =>
              Math.min(prev + 1, bookingData.pageInfo.totalPages - 1),
            )
          }
        >
          &gt;
        </span>
      </div>
    </div>
  );
};

export default MyBookingBox;
