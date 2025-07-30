import React, { useState, useEffect } from "react";
import styles from "@styles/TransferModal.module.css";
import type { Transfer } from "../../types/Transfer";

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  transfer: Transfer;
  userCoins: number;
}

const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  onClose,
  transfer,
  userCoins,
}) => {
  const [step, setStep] = useState(1);
  const [transferAmount, setTransferAmount] = useState<string>("");

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const weekday = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()];
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}년 ${month}월 ${day}일 ${weekday}요일 ${hours}:${minutes}`;
  };

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setTransferAmount("");
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleTransferAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setTransferAmount(value);
  };

  const handleNextStep = () => {
    const transferValue = parseInt(transferAmount, 10);
    if (isNaN(transferValue) || transferValue <= transfer.currrentHighestBid) {
      alert("현재 최고 코인보다 높은 금액을 입력해야 합니다.");
      return;
    }
    if (transferValue > userCoins) {
      alert("사용 가능 코인이 부족합니다.");
      return;
    }
    setStep(2);
  };

  const handlePayment = () => {
    console.log(
      `Payment confirmed for ticket ${transfer.id} with ${transferAmount} coins.`,
    );
    onClose();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>
          &times;
        </button>

        {step === 1 && (
          <>
            <div className={styles.infoGrid}>
              <div className={styles.infoLabel}>공연 일시</div>
              <div className={styles.infoValue}>
                {formatDate(transfer.showDate)}- {transfer.showTime}
              </div>

              <div className={styles.infoLabel}>좌석 번호 - 가격</div>
              <div className={styles.infoValue}>
                {transfer.seatNumber} -{" "}
                {transfer.price.toLocaleString()}원
              </div>

              <div className={styles.infoLabel}>현재 최고 코인</div>
              <div className={styles.infoValueHighlight}>
                {transfer.currrentHighestBid.toLocaleString()} coin
              </div>

              <div className={styles.infoLabel}>사용 가능 코인</div>
              <div className={styles.infoValue}>
                {userCoins.toLocaleString()} coin
              </div>

              <div className={styles.infoLabel}>코인 사용</div>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  className={styles.coinInput}
                  value={transferAmount}
                  onChange={handleTransferAmountChange}
                  placeholder="coin"
                />
                <span className={styles.inputHint}>
                  *최저 코인 이상만 가능합니다.
                </span>
              </div>
            </div>
            <button className={styles.submitButton} onClick={handleNextStep}>
              다음
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className={styles.stepTitle}>주의사항</h2>
            <div className={styles.termsContainer}>
              <p>
                <strong>티켓 양도 거래 주의사항</strong>
              </p>
              <p>
                - 티켓 양도 및 구매는 신중하게 결정해주세요. 거래가 시작된
                이후에는 취소가 불가능합니다.
              </p>
              <p>
                - 개인정보(실명, 연락처 등)는 거래 상대방에게 공개될 수
                있습니다.
              </p>
              <p>
                - 모든 거래는 본 사이트의 규정을 따르며, 규정 위반 시 서비스
                이용에 제한을 받을 수 있습니다.
              </p>
              <p>
                - 최종 결제 금액은 제한 시간내에 결제되어야 하며, 티켓은
                환불되지 않습니다.
              </p>
            </div>
            <button className={styles.submitButton} onClick={handlePayment}>
              동의 및 결제하기
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TransferModal;
