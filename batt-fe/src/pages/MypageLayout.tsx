import { Routes, Route, Outlet } from "react-router-dom";
import MypageSidebar from "../components/MypageSidebar";
import styles from "../styles/MypageLayout.module.css";
import MyPageHome from "./MyPageHome";
import MyInfoPage from "./MyInfoPage";
import CoinPage from "./CoinPage";

const Bookings = () => <div>예매 내역</div>;
const Reviews = () => <div>리뷰 내역</div>;

const MypageLayout = () => {
  return (
    <div className={styles.layout}>
      <MypageSidebar />
      <main className={styles.content}>
        <Routes>
          <Route index element={<MyPageHome />} />
          <Route path="info" element={<MyInfoPage />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="coin" element={<CoinPage />} />
        </Routes>
        <Outlet />
      </main>
    </div>
  );
};

export default MypageLayout;
