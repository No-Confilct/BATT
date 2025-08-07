package ssafy.batt.api.service.payment;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.common.exception.PaymentException;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.payment.Payment;
import ssafy.batt.domain.refund.Refund;
import ssafy.batt.domain.refund.RefundRepository;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

@Slf4j
@Service
@RequiredArgsConstructor
public class RefundService {

    private final RefundRepository refundRepository;

    @Transactional
    public void processRefund(Payment payment, Integer cancelAmount, String cancelReason) {
        CancelFeeInfo cancelFeeInfo = calculateCancelFee(payment.getBooking());
        
        if (!cancelAmount.equals(payment.getAmount())) {
            throw new PaymentException("취소 금액은 결제 금액과 정확히 일치해야 합니다. 결제 금액: " + payment.getAmount() + "원");
        }
        
        int actualRefundAmount = cancelAmount - cancelFeeInfo.feeAmount();
        
        Refund refund = new Refund(payment, actualRefundAmount, cancelFeeInfo.feeAmount(), cancelReason);
        refund.completeRefund();
        
        Refund savedRefund = refundRepository.save(refund);
        
        log.info("환불 처리 완료 - paymentId: {}, 원금: {}원, 수수료: {}원 ({}%), 실제환불: {}원", 
            payment.getId(), cancelAmount, 
            cancelFeeInfo.feeAmount(), cancelFeeInfo.feeRate(), actualRefundAmount);

    }

    private CancelFeeInfo calculateCancelFee(Booking booking) {
        LocalDateTime bookingTime = booking.getCreatedAt();
        LocalDateTime now = LocalDateTime.now();
        
        long daysDifference = ChronoUnit.DAYS.between(bookingTime, now);

        if (daysDifference == 0) {
            throw new PaymentException("당일 예매는 취소가 불가능합니다.");
        }

        int feeRate;
        
        if (daysDifference <= 3) {
            feeRate = 30;
        } else if (daysDifference <= 5) {
            feeRate = 20;
        } else if (daysDifference <= 7) {
            feeRate = 10;
        } else {
            feeRate = 0;
        }
        
        int totalAmount = booking.getTotalAmount();
        int feeAmount = totalAmount * feeRate / 100;
        
        log.info("취소 수수료 계산 - bookingId: {}, 예매일시: {}, 취소일시: {}, 일수차이: {}일, 수수료율: {}%, 수수료: {}원",
            booking.getId(), bookingTime, now, daysDifference, feeRate, feeAmount);
        
        return new CancelFeeInfo(feeRate, feeAmount);
    }

}