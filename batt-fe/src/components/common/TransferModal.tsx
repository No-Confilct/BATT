import React, { useState } from "react";
import styles from "./Modal.module.css";
import Modal from "./Modal";

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (transferEndDateTime: string) => void;
  performanceDate: string;
  isLoading?: boolean;
}

const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  performanceDate,
  isLoading = false,
}) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  // 공연일까지 남은 일수 계산
  const getDaysUntilPerformance = () => {
    const today = new Date();
    const performance = new Date(performanceDate);
    const diffTime = performance.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // 수수료 계산 (새로운 정책에 따라)
  const getFeePercentage = () => {
    const daysUntil = getDaysUntilPerformance();
    if (daysUntil >= 8) return 0; // 8일 전까지 무료
    if (daysUntil >= 6) return 10; // 7-6일 전 10%
    if (daysUntil >= 4) return 20; // 5-4일 전 20%
    if (daysUntil >= 1) return 30; // 3-1일 전 30%
    return -1; // 당일은 불가능
  };

  // 최소/최대 날짜 설정
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getMaxDate = () => {
    const performance = new Date(performanceDate);
    // 공연일 하루 전까지
    performance.setDate(performance.getDate() - 1);
    return performance.toISOString().split("T")[0];
  };

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      alert("양도 마감 날짜와 시간을 모두 선택해주세요.");
      return;
    }

    // 사용자가 선택한 로컬 시간을 UTC로 변환
    const localDateTime = new Date(`${selectedDate}T${selectedTime}`);
    const utcDateTime = localDateTime.toISOString();

    onConfirm(utcDateTime);
  };

  const feePercentage = getFeePercentage();
  const daysUntil = getDaysUntilPerformance();

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={styles.modalContent}>
        <h2 className={styles.modalTitle}>티켓 양도 신청</h2>

        <div className={styles.infoSection}>
          <h3>수수료 안내</h3>
          <div className={styles.feeInfo}>
            <p>
              • 예매 당일 및 공연 8일 전까지: <strong>0%</strong> 수수료
            </p>
            <p>
              • 공연 7-6일 전: <strong>10%</strong> 수수료
            </p>
            <p>
              • 공연 5-4일 전: <strong>20%</strong> 수수료
            </p>
            <p>
              • 공연 3-1일 전: <strong>30%</strong> 수수료
            </p>
            <p>
              • 공연 당일: <strong>양도 불가</strong>
            </p>
          </div>
          <div className={styles.currentFee}>
            {feePercentage === -1 ? (
              <span style={{ color: 'red' }}>현재 양도 불가 (공연 당일)</span>
            ) : (
              <>현재 수수료: <strong>{feePercentage}%</strong> (공연까지 {daysUntil}일)</>
            )}
          </div>
        </div>

        <div className={styles.warningSection}>
          <p className={styles.warningText}>
            ⚠️{" "}
            <strong>
              양도받을 사람이 없을 시에는 양도 마감일 기준으로 수수료 제외 후
              환불됩니다.
            </strong>
          </p>
        </div>

        <div className={styles.inputSection}>
          <h3>양도 마감 시간 설정</h3>
          <div className={styles.dateTimeInputs}>
            <div className={styles.inputGroup}>
              <label htmlFor="transfer-date">마감 날짜</label>
              <input
                id="transfer-date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={getMinDate()}
                max={getMaxDate()}
                className={styles.dateInput}
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="transfer-time">마감 시간</label>
              <input
                id="transfer-time"
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className={styles.timeInput}
              />
            </div>
          </div>
          <p className={styles.timeZoneInfo}>
            * 시간은 현재 사용 중인 시간대(
            {Intl.DateTimeFormat().resolvedOptions().timeZone})를 기준으로
            입력해주세요.
          </p>
        </div>

        <div className={styles.modalActions}>
          <button
            onClick={onClose}
            className={styles.cancelButton}
            disabled={isLoading}
          >
            취소
          </button>
          <button
            onClick={handleSubmit}
            className={styles.confirmButton}
            disabled={isLoading || feePercentage === -1}
          >
            {isLoading ? "처리 중..." : "양도 신청"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default TransferModal;
