import { Routes, Route, Outlet } from "react-router-dom";
import MypageSidebar from "../components/mypage/MypageSidebar";
import styles from "../styles/MypageLayout.module.css";
import MyPageHome from "./MyPageHome";
import MyInfoPage from "./MyInfoPage";
import CoinPage from "./CoinPage";
import MyReviewPage from "./MyReviewPage";
import MyBookingPage from "../pages/MyBookingPage";
import BookingDetailPage from "./BookingDetailPage";

const Bookings = () => <MyBookingPage />;

const MypageLayout = () => {
  return (
    <div className={styles.layout}>
      <MypageSidebar />
      <main className={styles.content}>
        <Routes>
          <Route index element={<MyPageHome />} />
          <Route path="info" element={<MyInfoPage />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="bookings/:bookingId" element={<BookingDetailPage />} />
          <Route path="reviews" element={<MyReviewPage />} />
          <Route path="coin" element={<CoinPage />} />
        </Routes>
        <Outlet />
      </main>
    </div>
  );
};

export default MypageLayout;
