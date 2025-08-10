import React, { useState } from "react";
import styles from "./Modal.module.css";
import Modal from "./Modal";

interface CancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (cancelReason: string) => void;
  bookingInfo: {
    title: string;
    performanceDate: string;
    performanceTime: string;
    totalAmount: number;
    seatCount: number;
  };
  isLoading?: boolean;
}

const CancelModal: React.FC<CancelModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  bookingInfo,
  isLoading = false,
}) => {
  const [cancelReason, setCancelReason] = useState("");
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={styles.modalContent}>
        <h2 className={styles.modalTitle}>예매 취소</h2>
        
        <div className={styles.bookingInfo}>
          <h3>취소할 예매 정보</h3>
          <div className={styles.infoGrid}>
            <span>공연명</span>
            <span>{bookingInfo.title}</span>
            <span>공연일시</span>
            <span>{bookingInfo.performanceDate} {bookingInfo.performanceTime}</span>
            <span>매수</span>
            <span>{bookingInfo.seatCount}매</span>
            <span>결제금액</span>
            <span>{bookingInfo.totalAmount.toLocaleString()}원</span>
          </div>
        </div>

        <div className={styles.warningSection}>
          <h3>취소 안내사항</h3>
          <ul className={styles.warningList}>
            <li>예매 취소 시 전액 환불됩니다.</li>
            <li>취소된 예매는 복구할 수 없습니다.</li>
            <li>환불은 영업일 기준 3-5일 소요됩니다.</li>
          </ul>
        </div>

        <div className={styles.reasonSection}>
          <h3>취소 사유</h3>
          <textarea
            className={styles.reasonTextarea}
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            placeholder="취소 사유를 입력해주세요"
            rows={3}
          />
        </div>

        <div className={styles.confirmSection}>
          <p className={styles.confirmText}>
            정말로 예매를 취소하시겠습니까?
          </p>
        </div>

        <div className={styles.modalActions}>
          <button
            onClick={onClose}
            className={styles.cancelButton}
            disabled={isLoading}
          >
            아니요
          </button>
          <button
            onClick={() => {
              if (!cancelReason.trim()) {
                alert("취소 사유를 입력해주세요.");
                return;
              }
              onConfirm(cancelReason);
            }}
            className={styles.confirmButton}
            disabled={isLoading}
          >
            {isLoading ? "처리 중..." : "네, 취소합니다"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CancelModal;

