import { useState, useEffect } from "react";
import styles from "../styles/MyCoinBox.module.css";

type CoinHistory = {
  id: number;
  status: "EARNED" | "SPENT";
  description: string;
  logCreatedAt: string;
  amount: number;
  remainCoin: number;
};

const ITEMS_PER_PAGE = 10;

const MyCoinBox = () => {
  const [history, setHistory] = useState<CoinHistory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const response = await fetch("/data/coinHistory.json");
        if (!response.ok) {
          throw new Error("데이터를 불러오는데 실패했습니다.");
        }
        const data = await response.json();
        setHistory(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const totalPages = Math.ceil(history.length / ITEMS_PER_PAGE);
  const currentItems = history.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={currentPage === i ? styles.activePage : ""}
        >
          {i}
        </button>,
      );
    }
    return pageNumbers;
  };

  const formatDate = (dateString: string) => {
    return `${dateString.substring(0, 4)}.${dateString.substring(4, 6)}.${dateString.substring(6, 8)}`;
  };

  if (loading) return <div className={styles.message}>로딩 중...</div>;
  if (error)
    return <div className={`${styles.message} ${styles.error}`}>{error}</div>;

  return (
    <div className={styles.box}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>순서</th>
            <th>적립/사용</th>
            <th>사유</th>
            <th>날짜</th>
            <th>코인 변동</th>
            <th>잔여 코인</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((item, index) => {
            const isEarned = item.status === "EARNED";
            return (
              <tr key={item.id}>
                <td>
                  {history.length - (currentPage - 1) * ITEMS_PER_PAGE - index}
                </td>
                <td>
                  <span
                    className={`${styles.tag} ${isEarned ? styles.earned : styles.used}`}
                  >
                    {isEarned ? "적립" : "사용"}
                  </span>
                </td>
                <td>{item.description}</td>
                <td>{formatDate(item.logCreatedAt)}</td>
                <td className={isEarned ? styles.plus : styles.minus}>
                  {isEarned ? "+" : "−"} {item.amount.toLocaleString()} C
                </td>
                <td>{item.remainCoin.toLocaleString()} C</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className={styles.pagination}>
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          &lt;
        </button>
        {renderPageNumbers()}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default MyCoinBox;
