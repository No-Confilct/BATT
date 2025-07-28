import React, { useState, useEffect } from "react";
import styles from "../styles/TransferList.module.css";
import TransferModal from "./TransferModal";

export interface Ticket {
  id: number;
  performanceId: number;
  performanceDate: string;
  performanceLevel: string;
  performanceSeat: string;
  price: number;
  deadline: string;
  status: "OPEN" | "CLOSED";
  participants: number;
}

const TransferItem: React.FC<{
  ticket: Ticket;
  onTransferClick: (ticket: Ticket) => void;
}> = ({ ticket, onTransferClick }) => {
  const [isClosed, setIsClosed] = useState(ticket.status === "CLOSED");
  const [remainingTime, setRemainingTime] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const weekday = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()];
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}/${month}/${day} ${weekday}요일 ${hours}:${minutes}`;
  };

  const ticketDetails = `${formatDate(
    ticket.performanceDate,
  )} - ${ticket.performanceLevel}석 - ${ticket.performanceSeat}`;

  useEffect(() => {
    if (ticket.status === "CLOSED") {
      setIsClosed(true);
      return;
    }

    const interval = setInterval(() => {
      const now = new Date();
      const deadlineDate = new Date(ticket.deadline);
      const diff = deadlineDate.getTime() - now.getTime();

      if (diff <= 0) {
        setIsClosed(true);
        clearInterval(interval);
        return;
      }

      setIsUrgent(diff < 24 * 60 * 60 * 1000);

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setRemainingTime(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
          2,
          "0",
        )}:${String(seconds).padStart(2, "0")}`,
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [ticket.deadline, ticket.status]);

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
        <span className={styles.price}>{ticket.price.toLocaleString()}원</span>
      </div>
      <div className={styles.rightSection}>
        <span className={styles.participants}>
          {isClosed ? "최종" : "현재"}: {ticket.participants} 코인
        </span>
        <button
          className={styles.actionButton}
          disabled={isClosed}
          onClick={() => onTransferClick(ticket)}
        >
          참여하기 &gt;
        </button>
      </div>
    </div>
  );
};

const TransferList: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const userCoins = 500;

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/data/transferTickets.json");
        const data: Ticket[] = await response.json();

        const now = new Date();
        const adjustedData = data.map((ticket, index) => {
          if (ticket.status === "OPEN") {
            if (index === 0) {
              return {
                ...ticket,
                deadline: new Date(
                  now.getTime() + 5 * 60 * 60 * 1000,
                ).toISOString(),
              };
            }
            return {
              ...ticket,
              deadline: new Date(
                now.getTime() + 30 * 60 * 60 * 1000,
              ).toISOString(),
            };
          }
          return ticket;
        });

        setTickets(adjustedData);
      } catch (error) {
        console.error("Failed to fetch tickets:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const handleOpenModal = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTicket(null);
  };

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  return (
    <>
      <div className={styles.listContainer}>
        <h2 className={styles.title}>양도 티켓 리스트</h2>
        {tickets.map((ticket) => (
          <TransferItem
            key={ticket.id}
            ticket={ticket}
            onTransferClick={handleOpenModal}
          />
        ))}
      </div>
      {selectedTicket && (
        <TransferModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          ticket={selectedTicket}
          userCoins={userCoins}
        />
      )}
    </>
  );
};

export default TransferList;
