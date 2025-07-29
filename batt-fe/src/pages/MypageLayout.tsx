import { Routes, Route, Outlet } from "react-router-dom";
import MypageSidebar from "../components/MypageSidebar";
import styles from "../styles/MypageLayout.module.css";
import MyPageHome from "./MyPageHome";
import MyInfoPage from "./MyInfoPage";
import CoinPage from "./CoinPage";
import MyReviewPage from "./MyReviewPage";

const Bookings = () => <div>예매 내역</div>;

const MypageLayout = () => {
  return (
    <div className={styles.layout}>
      <MypageSidebar />
      <main className={styles.content}>
        <Routes>
          <Route index element={<MyPageHome />} />
          <Route path="info" element={<MyInfoPage />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="reviews" element={<MyReviewPage />} />
          <Route path="coin" element={<CoinPage />} />
        </Routes>
        <Outlet />
      </main>
    </div>
  );
};

export default MypageLayout;
