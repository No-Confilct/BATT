import React from "react";
import styles from "../styles/PerformanceInfoPage.module.css";
import PerformanceInfo from "../components/PerformanceInfo";
import BookingCalendar from "../components/BookingCalendar";
import PerformanceDetail from "../components/PerformanceDetail";

const PerfomanceInfoPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.leftColumn}>
        <PerformanceInfo size="large" />
        <div className={styles.detailSection}>
          <PerformanceDetail />
        </div>
      </div>
      <div className={styles.rightColumn}>
        <div className={styles.stickyWrapper}>
          <BookingCalendar />
        </div>
      </div>
    </div>
  );
};

export default PerfomanceInfoPage;
