import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import styles from "@styles/BookingDetailBox.module.css";
import type { BookingDetail } from "../../types/BookingDetail";
import type { Seat } from "../../types/Seat";
import { fetchBookingDetail } from "../../lib/api/bookings";
import { createReview } from "../../lib/api/reviews";
import StarRating from "../common/StarRating";
import { useAuthStore } from "../../stores/authStore";

interface BookingDetailBoxProps {
  bookingId: number;
}

const BookingDetailBox: React.FC<BookingDetailBoxProps> = ({ bookingId }) => {
  const [reviewContent, setReviewContent] = useState("");
  const [rating, setRating] = useState(0);
  const { memberId } = useAuthStore();

  const {
    data: booking,
    isLoading,
    isError,
    error,
  } = useQuery<BookingDetail, Error>({
    queryKey: ["bookingDetail", memberId, bookingId],
    queryFn: () => {
      if (!memberId) throw new Error("사용자 정보가 없습니다.");
      return fetchBookingDetail({ memberId, bookingId });
    },
    enabled: !!memberId,
  });

  const createReviewMutation = useMutation({
    mutationFn: () => {
      if (!memberId) throw new Error("사용자 정보가 없습니다.");
      return createReview(memberId, bookingId, {
        rating: rating,
        content: reviewContent,
      });
    },
    onSuccess: () => {
      alert("리뷰가 작성되었습니다.");
      setReviewContent("");
      setRating(0);
    },
    onError: (error) => {
      console.error("리뷰 작성 실패:", error);
      alert("리뷰 작성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    },
  });

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  if (isError) {
    return <div>에러: {error?.message}</div>;
  }

  if (!booking) {
    return <div>예매 정보를 찾을 수 없습니다.</div>;
  }

  const isPastPerformance = new Date(booking.performanceDate) < new Date();
  const isCancellable =
    booking.status === "CONFIRMED" &&
    new Date(booking.performanceDate) > new Date();

  const getStatusText = (status: string) => {
    switch (status) {
      case "CANCELLED":
        return "취소";
      case "CONFIRMED":
        return "예매 완료";
      case "TRANSFERRED":
        return "양도";
      default:
        return status;
    }
  };

  const handleReviewSubmit = () => {
    if (!reviewContent.trim()) {
      alert("리뷰 내용을 입력해주세요.");
      return;
    }
    if (rating === 0) {
      alert("별점을 선택해주세요.");
      return;
    }
    createReviewMutation.mutate();
  };

  return (
    <div className={styles.box}>
      <div className={styles.infoBox}>
        <img
          src={booking.posterImageUrl}
          alt={booking.title}
          className={styles.poster}
        />
        <div className={styles.details}>
          <h2>{booking.title}</h2>
          <div className={styles.grid}>
            <span>예매 번호</span>
            <strong>{booking.orderId}</strong>
            <span>공연장</span>
            <span>{booking.venueName}</span>
            <span>예매 일시</span>
            <span>
              {booking.bookingCreatedAt.split("T")[0]}{" "}
              {booking.bookingCreatedAt.split("T")[1].split(":")[0]}:
              {booking.bookingCreatedAt.split("T")[1].split(":")[1]}
            </span>
            <span>예매자</span>
            <span>{booking.memberName}</span>
            <span>관람 일시</span>
            <span>
              {booking.performanceDate} {booking.performanceTime}
            </span>
            <span>취소 가능</span>
            <span>
              {isCancellable ? `${booking.performanceDate} 까지` : "불가능"}
            </span>
            <span>매수</span>
            <span>{booking.seatCount}매</span>
            <span>상태</span>
            <span>{getStatusText(booking.status)}</span>
          </div>
        </div>
      </div>

      <h3 className={styles.sectionTitle}>결제 정보</h3>
      <div className={styles.paymentGrid}>
        <span>결제 수단</span>
        <span>{booking.paymentMethod}</span>
        <span>결제 금액</span>
        <span>{booking.totalAmount.toLocaleString()}원</span>
      </div>

      <h3 className={styles.sectionTitle}>좌석 정보</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>예매 번호</th>
            <th>등급</th>
            <th>좌석</th>
            <th>가격</th>
          </tr>
        </thead>
        <tbody>
          {booking.seatDetails.map((seat: Seat, index: number) => (
            <tr key={index}>
              <td>{seat.bookingNumber}</td>
              <td>{seat.grade}</td>
              <td>{seat.seatNumber}</td>
              <td>{seat.price.toLocaleString()}원</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.actions}>
        {isCancellable && !isPastPerformance && (
          <>
            <button className={styles.secondaryButton}>양도하기</button>
            <button className={styles.primaryButton}>취소하기</button>
          </>
        )}
        {booking.status === "CONFIRMED" && isPastPerformance && (
          <div className={styles.reviewSection}>
            <div className={styles.starRatingWrapper}>
              <StarRating rating={rating} setRating={setRating} size="large" />
            </div>
            <textarea
              className={styles.reviewTextarea}
              value={reviewContent}
              onChange={(e) => setReviewContent(e.target.value)}
              placeholder="리뷰를 작성해주세요."
            />
            <button
              onClick={handleReviewSubmit}
              className={styles.primaryButton}
              disabled={createReviewMutation.isPending}
            >
              리뷰 작성하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingDetailBox;
