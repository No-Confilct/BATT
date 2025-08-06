import React, { useState, useEffect } from "react";
import styles from "@styles/TransferList.module.css";
import TransferModal from "./TransferModal";
import type { Transfer } from "../../types/Transfer";

const TransferItem: React.FC<{
  transfer: Transfer;
  onTransferClick: (transfer: Transfer) => void;
}> = ({ transfer, onTransferClick }) => {
  const [isClosed, setIsClosed] = useState(transfer.status === "ENDED");
  // const [remainingTime, setRemainingTime] = useState(transfer.ramainTime || "");
  // const [isUrgent, setIsUrgent] = useState(false);
  const remainingTime = transfer.ramainTime;
  const isUrgent = false;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const weekday = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()];
    return `${year}/${month}/${day} ${weekday}요일 ${transfer.showTime}`;
  };

  const ticketDetails = `${formatDate(
    transfer.showDate,
  )} - ${transfer.seatNumber}`;

  useEffect(() => {
    if (transfer.status === "ENDED") {
      setIsClosed(true);
      return;
    }

    const interval = setInterval(() => {}, 1000);

    return () => clearInterval(interval);
  }, [transfer.status]);

  const itemClassName = `${styles.ticketItem} ${isClosed ? styles.closed : ""}`;
  const timerClassName = `${styles.timer} ${
    !isClosed && (isUrgent ? styles.timerRed : styles.timerBlue)
  }`;

  return (
    <div className={itemClassName}>
      <div className={styles.leftSection}>
        <div className={styles.deadline}>
          {isClosed ? (
            "마감"
          ) : (
            <>
              마감시간
              <span className={timerClassName}>{remainingTime}</span>
            </>
          )}
        </div>
      </div>
      <div className={styles.centerSection}>
        <span className={styles.details}>{ticketDetails}</span>
        <span className={styles.price}>
          {transfer.price.toLocaleString()}원
        </span>
      </div>
      <div className={styles.rightSection}>
        <span className={styles.participants}>
          {isClosed ? "최종" : "현재"}: {transfer.currrentHighestBid} 코인
        </span>
        <button
          className={styles.actionButton}
          disabled={isClosed}
          onClick={() => onTransferClick(transfer)}
        >
          참여하기 &gt;
        </button>
      </div>
    </div>
  );
};

const TransferList: React.FC = () => {
  // const [transfers, setTransfers] = useState<Transfer[]>([]);
  // const [isLoading, setIsLoading] = useState(true);
  const transfers: Transfer[] = [];
  const isLoading = true;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState<Transfer | null>(
    null,
  );
  const userCoins = 500;

  // useEffect(() => {
  //   const fetchTransfers = async () => {
  //     try {
  //       setIsLoading(true);
  //       const response = await fetch("/data/transferTickets.json");
  //       const data: Ticket[] = await response.json();

  //       const now = new Date();
  //       const adjustedData = data.map((ticket, index) => {
  //         if (ticket.status === "OPENED") {
  //           if (index === 0) {
  //             return {
  //               ...ticket,
  //               deadline: new Date(
  //                 now.getTime() + 5 * 60 * 60 * 1000,
  //               ).toISOString(),
  //             };
  //           }
  //           return {
  //             ...ticket,
  //             deadline: new Date(
  //               now.getTime() + 30 * 60 * 60 * 1000,
  //             ).toISOString(),
  //           };
  //         }
  //         return ticket;
  //       });

  //       setTickets(adjustedData);
  //     } catch (error) {
  //       console.error("Failed to fetch tickets:", error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   fetchTransfers();
  // }, []);

  const handleOpenModal = (transfer: Transfer) => {
    setSelectedTransfer(transfer);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTransfer(null);
  };

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  return (
    <>
      <div className={styles.listContainer}>
        <h2 className={styles.title}>양도 티켓 리스트</h2>
        {transfers.map((transfer) => (
          <TransferItem
            key={transfer.id}
            transfer={transfer}
            onTransferClick={handleOpenModal}
          />
        ))}
      </div>
      {selectedTransfer && (
        <TransferModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          transfer={selectedTransfer}
          userCoins={userCoins}
        />
      )}
    </>
  );
};

export default TransferList;
