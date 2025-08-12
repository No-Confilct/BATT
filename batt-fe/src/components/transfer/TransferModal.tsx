import React, { useState, useEffect, useMemo } from "react";
import styles from "@styles/TransferModal.module.css";
import type { Transfer } from "../../types/Transfer";
import { createBid } from "../../lib/api/transfers";
import Swal from "sweetalert2";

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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const weekday = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()];
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}년 ${month}월 ${day}일 ${weekday}요일 ${hours}:${minutes}`;
  };

  const seatLabel = useMemo(() => {
    const seats = Array.isArray(transfer.seatNumber)
      ? transfer.seatNumber.join(", ")
      : String(transfer.seatNumber ?? "");
    return seats;
  }, [transfer.seatNumber]);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setTransferAmount("");
      setIsSubmitting(false);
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
    if (isNaN(transferValue) || transferValue <= transfer.currentHighestBid) {
      Swal.fire({
        icon: "error",
        text: "현재 최고 BATT보다 높은 금액을 입력해야 합니다.",
      });
      return;
    }
    if (transferValue > userCoins) {
      Swal.fire({
        icon: "error",
        text: "사용 가능 BATT가 부족합니다.",
      });
      return;
    }
    setStep(2);
  };

  const handlePayment = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await createBid(transfer.transferId, {
        coin: parseInt(transferAmount, 10),
      });

      Swal.fire({
        icon: "success",
        text: "입찰이 성공적으로 등록되었습니다!",
      });
      onClose();
    } catch (error: any) {
      console.error("입찰 등록 실패:", error);
      if (error.response?.status === 400) {
        Swal.fire({
          icon: "error",
          text: "입찰 금액이 유효하지 않습니다. 현재 BATT보다 높은 금액을 입력해주세요.",
        });
      } else if (error.response?.status === 401) {
        Swal.fire({
          icon: "error",
          text: "로그인이 필요합니다.",
        });
      } else if (error.response?.status === 403) {
        Swal.fire({
          icon: "error",
          text: "입찰 권한이 없습니다.",
        });
      } else {
        Swal.fire({
          icon: "error",
          text: "입찰 등록 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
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
                {formatDate(transfer.performanceDate)}
                {transfer.performanceTime
                  ? ` - ${transfer.performanceTime}`
                  : ""}
              </div>

              <div className={styles.infoLabel}>좌석 번호 - 가격</div>
              <div className={styles.infoValue}>
                {seatLabel} - {transfer.price.toLocaleString()}원
              </div>

              <div className={styles.infoLabel}>현재 최고 BATT</div>
              <div className={styles.infoValueHighlight}>
                {transfer.currentHighestBid.toLocaleString()} BATT
              </div>

              <div className={styles.infoLabel}>사용 가능 BATT</div>
              <div className={styles.infoValue}>
                {userCoins.toLocaleString()} BATT
              </div>

              <div className={styles.infoLabel}>BATT 사용</div>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  className={styles.coinInput}
                  value={transferAmount}
                  onChange={handleTransferAmountChange}
                  placeholder="BATT"
                />
                <span className={styles.inputHint}>
                  *현재 최고 BATT 초과 금액만 가능합니다.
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
            <button
              className={styles.submitButton}
              onClick={handlePayment}
              disabled={isSubmitting}
            >
              {isSubmitting ? "입찰 등록 중..." : "동의 및 결제하기"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TransferModal;
