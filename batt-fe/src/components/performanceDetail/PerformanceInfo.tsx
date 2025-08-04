import React, { useState, useEffect } from "react";
import styles from "@styles/PerformanceInfo.module.css";
import posterImage from "../../assets/images/memphis_poster.gif";

interface PerformanceData {
  title: string;
  date: string;
  time: string;
  place: string;
  age: string;
  prices: {
    vip: string;
    r: string;
    s: string;
    a: string;
  };
}

interface PerformanceInfoProps {
  size?: "large" | "small";
}

const PerformanceInfo: React.FC<PerformanceInfoProps> = ({
  size = "small",
}) => {
  const [performanceData, setPerformanceData] =
    useState<PerformanceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/data/performanceInfo.json");
        const data = await response.json();
        setPerformanceData(data);
      } catch (error) {
        console.error("Failed to fetch performance info:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInfo();
  }, []);

  const cardClasses = `${styles.card} ${
    size === "large" ? styles.cardLarge : styles.cardSmall
  }`;

  if (isLoading) {
    return <div>정보를 불러오는 중...</div>;
  }

  if (!performanceData) {
    return <div>공연 정보를 불러오지 못했습니다.</div>;
  }

  return (
    <div>
      <div className={styles.title}>{performanceData.title}</div>
      <div className={cardClasses}>
        <img
          src={posterImage}
          alt="Memphis The Musical Poster"
          className={styles.posterImage}
        />
        <div className={styles.info}>
          <div className={styles.details}>
            <span className={styles.label}>장소</span>
            <span>{performanceData.place}</span>
            <span className={styles.label}>공연기간</span>
            <span>{performanceData.date}</span>
            <span className={styles.label}>공연시간</span>
            <span>{performanceData.time}분</span>
            <span className={styles.label}>관람연령</span>
            <span>{performanceData.age}세 이상 관람가</span>
            <span className={styles.label}>가격</span>
            <div className={styles.priceList}>
              <span>VIP석 {performanceData.prices.vip}원</span>
              <span>R석 {performanceData.prices.r}원</span>
              <span>S석 {performanceData.prices.s}원</span>
              <span>A석 {performanceData.prices.a}원</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceInfo;
