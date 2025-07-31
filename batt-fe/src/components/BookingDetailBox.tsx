import React, { useState, useEffect } from "react";
import styles from "../styles/BookingDetailBox.module.css";

interface Seat {
  grade: string;
  seatNumber: string;
  price: number;
}

interface Payment {
  method: string;
  cardName: string;
  installments: string;
}

interface BookingDetail {
  id: string;
  posterUrl: string;
  performanceTitle: string;
  bookingNumber: string;
  venue: string;
  bookingDate: string;
  bookerName: string;
  viewingDate: string;
  cancellationDeadline: string;
  quantity: number;
  status: "예매완료" | "취소" | "양도완료";
  totalPrice: number;
  ticketPrice: number;
  bookingFee: number;
  seats: Seat[];
  payment: Payment;
}

interface StarRatingProps {
  rating: number;
  setRating: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, setRating }) => {
  const totalStars = 5;
  const stars = [];
  for (let i = 1; i <= totalStars; i++) {
    const value = i * 2;
    if (value <= rating) {
      stars.push(
        <span
          key={`full-${i}`}
          className={styles.star}
          onClick={() => setRating(value)}
        >
          ★
        </span>,
      );
    }
    else if (value - 1 === rating) {
      stars.push(
        <span
          key={`half-${i}`}
          className={styles.star}
          onClick={() => setRating(value - 1)}
        >
          ★
        </span>,
      );
    }
    else {
      stars.push(
        <span
          key={`empty-${i}`}
          className={styles.starEmpty}
          onClick={() => setRating(value)}
        >
          ☆
        </span>,
      );
    }
  }
  return <div className={styles.starRating}>{stars}</div>;
};

interface BookingDetailBoxProps {
  bookingId: string;
}

const BookingDetailBox: React.FC<BookingDetailBoxProps> = ({ bookingId }) => {
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [reviewContent, setReviewContent] = useState("");
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const fetchBookingDetail = async () => {
      try {
        const response = await fetch("/data/bookingDetails.json");
        const data: BookingDetail[] = await response.json();
        const bookingDetail = data.find((b) => b.id === bookingId);
        setBooking(bookingDetail || null);
      } catch (error) {
        console.error("Failed to fetch booking details:", error);
      }
    };
    fetchBookingDetail();
  }, [bookingId]);

  if (!booking) {
    return <div>로딩 중...</div>;
  }

  const isPastPerformance = new Date(booking.viewingDate) < new Date();
  const isCancellable = booking.status === "예매완료";

  const handleReviewSubmit = () => {
    console.log({
      bookingId: booking.id,
      rating: rating / 2,
      content: reviewContent,
    });
    alert("리뷰가 작성되었습니다.");
  };

  return (
    <div className={styles.box}>
      <div className={styles.infoBox}>
        <img
          src={booking.posterUrl}
          alt={booking.performanceTitle}
          className={styles.poster}
        />
        <div className={styles.details}>
          <h2>{booking.performanceTitle}</h2>
          <div className={styles.grid}>
            <span>예매 번호</span>
            <strong>{booking.bookingNumber}</strong>
            <span>공연장</span>
            <span>{booking.venue}</span>
            <span>예매 일시</span>
            <span>{booking.bookingDate}</span>
            <span>예매자</span>
            <span>{booking.bookerName}</span>
            <span>관람 일시</span>
            <span>{booking.viewingDate}</span>
            <span>취소 가능</span>
            <span>{booking.cancellationDeadline}</span>
            <span>매수</span>
            <span>{booking.quantity}매</span>
            <span>상태</span>
            <span>{booking.status}</span>
          </div>
        </div>
      </div>

      <h3 className={styles.sectionTitle}>구매 내역</h3>
      <div className={styles.priceBox}>
        <span>
          총 구매금액 <strong>{booking.totalPrice.toLocaleString()}원</strong>
        </span>
        <span>
          티켓 가격 {booking.ticketPrice.toLocaleString()} + 예매 수수료{" "}
          {booking.bookingFee.toLocaleString()}
        </span>
      </div>

      <h3 className={styles.sectionTitle}>좌석 정보</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>좌석 등급</th>
            <th>좌석 번호</th>
            <th>가격</th>
          </tr>
        </thead>
        <tbody>
          {booking.seats.map((seat, index) => (
            <tr key={index}>
              <td>{seat.grade}</td>
              <td>{seat.seatNumber}</td>
              <td>{seat.price.toLocaleString()}원</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className={styles.sectionTitle}>결제 내역</h3>
      <table className={styles.table}>
        <tbody>
          <tr>
            <th>결제 방식</th>
            <td>{booking.payment.method}</td>
          </tr>
          <tr>
            <th>카드명</th>
            <td>{booking.payment.cardName}</td>
          </tr>
          <tr>
            <th>할부</th>
            <td>{booking.payment.installments}</td>
          </tr>
        </tbody>
      </table>

      <div className={styles.actions}>
        {isCancellable && !isPastPerformance && (
          <>
            <button className={styles.secondaryButton}>양도하기</button>
            <button className={styles.primaryButton}>취소하기</button>
          </>
        )}
        {isCancellable && isPastPerformance && (
          <div className={styles.reviewSection}>
            <StarRating rating={rating} setRating={setRating} />
            <textarea
              className={styles.reviewTextarea}
              value={reviewContent}
              onChange={(e) => setReviewContent(e.target.value)}
              placeholder="리뷰를 작성해주세요."
            />
            <button
              onClick={handleReviewSubmit}
              className={styles.primaryButton}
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
