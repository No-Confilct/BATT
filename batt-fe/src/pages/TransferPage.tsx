import React from "react";
import PerformanceInfo from "../components/PerformanceInfo";
import TransferList from "../components/TransferList";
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
