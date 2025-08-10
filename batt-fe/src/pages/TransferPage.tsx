import { useEffect, useState } from "react";
import TransferTicketList from "../components/transfer/TransferTicketList";
import styles from "../styles/TransferPage.module.css";
import PerformanceInfo from "../components/performanceDetail/PerformanceInfo";
import { useParams } from "react-router-dom";
import { getPerformanceDetail } from "../lib/api/performances";
import type { PerformanceData } from "../types/PerformanceData";

const TransferPage = () => {
  const { performanceId } = useParams();
  const [performanceData, setPerformanceData] =
    useState<PerformanceData | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!performanceId) {
        setPerformanceData(null);
        return;
      }
      try {
        const data = await getPerformanceDetail(Number(performanceId));
        setPerformanceData(data);
      } catch (e) {
        setPerformanceData(null);
      }
    };
    fetchDetail();
  }, [performanceId]);

  return (
    <div className={styles.container}>
      <PerformanceInfo size="small" performanceData={performanceData} />
      <TransferTicketList />
    </div>
  );
};

export default TransferPage;
