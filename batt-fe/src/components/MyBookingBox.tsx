import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/MyBookingBox.module.css";

interface Booking {
  id: number;
  bookingDate: string;
  bookingNumber: string;
  performanceTitle: string;
  viewingDate: string;
  quantity: number;
  status: "예매완료" | "취소";
}

const ITEMS_PER_PAGE = 10;

const MyBookingBox: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/data/myBookings.json");
        const data = await response.json();
        setBookings(data);
      } catch (error) {
        console.error("Failed to fetch bookings:", error);
      }
    };
    fetchBookings();
  }, []);

  const handleRowClick = (bookingNumber: string) => {
    navigate(`/mypage/bookings/${bookingNumber}`);
  };

  const totalPages = Math.ceil(bookings.length / ITEMS_PER_PAGE);
  const currentBookings = bookings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(
        <span
          key={i}
          onClick={() => handlePageChange(i)}
          className={currentPage === i ? styles.activePage : ""}
        >
          {i}
        </span>,
      );
    }
    return pageNumbers;
  };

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
          {currentBookings.map((booking, index) => (
            <tr
              key={booking.id}
              onClick={() => handleRowClick(booking.bookingNumber)}
              className={styles.clickableRow}
            >
              <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
              <td>{booking.bookingDate}</td>
              <td>{booking.bookingNumber}</td>
              <td>{booking.performanceTitle}</td>
              <td>{booking.viewingDate}</td>
              <td>{booking.quantity}매</td>
              <td>
                <span
                  className={booking.status === "취소" ? styles.cancelled : ""}
                >
                  {booking.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.pagination}>
        <span onClick={() => handlePageChange(currentPage - 1)}>&lt;</span>
        {renderPageNumbers()}
        <span onClick={() => handlePageChange(currentPage + 1)}>&gt;</span>
      </div>
    </div>
  );
};

export default MyBookingBox;
