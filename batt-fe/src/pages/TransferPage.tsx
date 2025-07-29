import React from "react";
import PerformanceInfo from "../components/performanceDetail/PerformanceInfo";
import TransferList from "../components/transfer/TransferTicketList";
import styles from "../styles/TransferPage.module.css";

const TransferPage: React.FC = () => {
  return (
    <div className={styles.pageContainer}>
      <div>
        <PerformanceInfo size="small" />
      </div>
      <div>
        <TransferList />
      </div>
    </div>
  );
};

export default TransferPage;
