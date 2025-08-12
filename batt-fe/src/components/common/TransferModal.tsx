import React, { useState } from "react";
import styles from "./Modal.module.css";
import Modal from "./Modal";
import Swal from "sweetalert2";

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (transferEndDateTime: number) => void;
  performanceDate: string;
  bookingCreatedAt?: number;
  isLoading?: boolean;
}

const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  performanceDate,
  bookingCreatedAt,
  isLoading = false,
}) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const getDaysUntilPerformance = () => {
    const today = new Date();
    const performance = new Date(performanceDate);
    const diffTime = performance.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isBookingToday = () => {
    if (!bookingCreatedAt) return false;

    const today = new Date();
    let bookingDate;

    // bookingCreatedAt이 초 단위인지 밀리초 단위인지 확인
    if (bookingCreatedAt < 10000000000) {
      // 초 단위라면 밀리초로 변환
      bookingDate = new Date(bookingCreatedAt * 1000);
    } else {
      // 이미 밀리초 단위
      bookingDate = new Date(bookingCreatedAt);
    }

    // 날짜만 비교 (시간 제외)
    const todayStr =
      today.getFullYear() +
      "-" +
      String(today.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(today.getDate()).padStart(2, "0");
    const bookingStr =
      bookingDate.getFullYear() +
      "-" +
      String(bookingDate.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(bookingDate.getDate()).padStart(2, "0");

    return todayStr === bookingStr;
  };

  const getFeePercentage = () => {
    if (isBookingToday()) return 0; // 예매 당일은 무조건 0%

    const daysUntil = getDaysUntilPerformance();
    if (daysUntil >= 8) return 0;
    if (daysUntil >= 6) return 10;
    if (daysUntil >= 4) return 20;
    if (daysUntil >= 1) return 30;
    return -1;
  };

  const getSelectedDateFeePercentage = () => {
    if (!selectedDate || !selectedTime) return null;

    const selectedDateTime = new Date(`${selectedDate}T${selectedTime}`);
    const performance = new Date(performanceDate);
    const diffTime = performance.getTime() - selectedDateTime.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays >= 8) return 0;
    if (diffDays >= 6) return 10;
    if (diffDays >= 4) return 20;
    if (diffDays >= 1) return 30;
    return -1;
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getMaxDate = () => {
    const performance = new Date(performanceDate);

    performance.setDate(performance.getDate() - 1);
    return performance.toISOString().split("T")[0];
  };

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      Swal.fire({
        icon: "error",
        text: "양도 마감 날짜와 시간을 모두 선택해주세요.",
      });
      return;
    }

    const localDateTime = new Date(`${selectedDate}T${selectedTime}`);
    const timestamp = Math.floor(localDateTime.getTime() / 1000); // 초 단위 타임스탬프

    onConfirm(timestamp);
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
              <span style={{ color: "red" }}>현재 양도 불가 (공연 당일)</span>
            ) : isBookingToday() ? (
              <span style={{ color: "#2196F3" }}>
                현재 수수료: <strong>0%</strong> (예매 당일 무료)
              </span>
            ) : (
              <>
                현재 수수료: <strong>{feePercentage}%</strong> (공연까지{" "}
                {daysUntil}일)
              </>
            )}
          </div>
          {selectedDate && selectedTime && (
            <div className={styles.selectedDateFee}>
              {(() => {
                const selectedFee = getSelectedDateFeePercentage();
                const selectedDateTime = new Date(
                  `${selectedDate}T${selectedTime}`,
                );
                const performance = new Date(performanceDate);
                const diffTime =
                  performance.getTime() - selectedDateTime.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                return selectedFee === -1 ? (
                  <span style={{ color: "red" }}>
                    ⚠️ 선택한 마감일({selectedDate} {selectedTime})은 양도 불가
                    시점입니다
                  </span>
                ) : (
                  <span style={{ color: "#2196F3", fontWeight: "bold" }}>
                    📅 선택한 마감일 기준 수수료: {selectedFee}% (공연까지{" "}
                    {diffDays}일)
                  </span>
                );
              })()}
            </div>
          )}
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
            disabled={
              isLoading ||
              feePercentage === -1 ||
              (!!selectedDate &&
                !!selectedTime &&
                getSelectedDateFeePercentage() === -1)
            }
          >
            {isLoading ? "처리 중..." : "양도 신청"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default TransferModal;
