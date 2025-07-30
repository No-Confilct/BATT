import { useEffect } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import MypageSidebar from "../components/mypage/MypageSidebar";
import styles from "../styles/MypageLayout.module.css";
import MyPageHome from "./MyPageHome";
import MyInfoPage from "./MyInfoPage";
import BookingDetailPage from "./BookingDetailPage";

import MyBookingBox from "../components/mypage/MyBookingBox";
import myBookingPageStyles from "../styles/MyBookingPage.module.css";

import MyReviewBox from "../components/mypage/MyReviewBox";
import myReviewPageStyles from "../styles/MyReviewPage.module.css";

import MyCoinBox from "../components/mypage/MyCoinBox";
import coinPageStyles from "../styles/CoinPage.module.css";

const MyBookingPage = () => (
  <div className={myBookingPageStyles.container}>
    <h1 className={myBookingPageStyles.title}>예매 내역</h1>
    <MyBookingBox />
  </div>
);

const MyReviewPage = () => (
  <div className={myReviewPageStyles.container}>
    <h1 className={myReviewPageStyles.title}>리뷰 관리</h1>
    <MyReviewBox />
  </div>
);

const CoinPage = () => (
  <div className={coinPageStyles.container}>
    <h1 className={coinPageStyles.title}>코인 내역</h1>
    <MyCoinBox />
  </div>
);

const MypageLayout = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    return () => {
      queryClient.removeQueries({ queryKey: ["userInfo"] });
      console.log("MyPage 캐시가 정리되었습니다.");
    };
  }, [queryClient]);

  return (
    <div className={styles.layout}>
      <MypageSidebar />
      <main className={styles.content}>
        <Routes>
          <Route index element={<MyPageHome />} />
          <Route path="info" element={<MyInfoPage />} />
          <Route path="bookings" element={<MyBookingPage />} />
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
