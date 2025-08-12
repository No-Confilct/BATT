package ssafy.batt.api.service.payment;

import static ssafy.batt.domain.booking.BookingStatus.CONFIRMED;
import static ssafy.batt.domain.payment.Method.TOSS;

import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.payment.request.PaymentCancelRequest;
import ssafy.batt.api.controller.payment.request.PaymentSuccessRequest;
import ssafy.batt.api.controller.payment.response.PaymentCancelResponse;
import ssafy.batt.api.controller.payment.response.PaymentSuccessResponse;
import ssafy.batt.domain.booingSeat.BookingSeat;
import ssafy.batt.domain.booingSeat.BookingSeatRepository;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.booking.BookingRepository;
import ssafy.batt.domain.booking.PaymentMethod;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.member.MemberRepository;
import ssafy.batt.domain.payment.Payment;
import ssafy.batt.domain.payment.PaymentRepository;
import ssafy.batt.domain.schedule.PerformanceSchedule;
import ssafy.batt.domain.schedule.PerformanceScheduleRepository;
import ssafy.batt.common.exception.PaymentException;
import ssafy.batt.domain.payment.Status;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentService {

  private final BookingRepository bookingRepository;
  private final PaymentRepository paymentRepository;
  private final MemberRepository memberRepository;
  private final PerformanceScheduleRepository performanceScheduleRepository;
  private final BookingSeatRepository bookingSeatRepository;
  private final TossPaymentClient tossPaymentClient;
  private final SeatReservationService seatReservationService;
  private final RefundService refundService;


  @Transactional
  public PaymentSuccessResponse processPaymentSuccess(PaymentSuccessRequest request) {

    java.util.Optional<Payment> existingPayment = paymentRepository.findByPaymentKey(request.paymentKey());
    if (existingPayment.isPresent()) {
      log.info("이미 처리된 결제 - paymentKey: {}", request.paymentKey());
      Booking existingBooking = existingPayment.get().getBooking();
      List<String> existingBookingNumbers = bookingSeatRepository.findByBooking(existingBooking)
          .stream()
          .map(BookingSeat::getBookingNumber)
          .toList();
      
      return new PaymentSuccessResponse(
          existingBooking.getId(),
          existingBooking.getOrderId(),
          existingBookingNumbers,
          Status.COMPLETED
      );
    }

    boolean paymentConfirmed = tossPaymentClient.confirmPayment(
        request.paymentKey(), 
        request.orderId(), 
        request.amount()
    );
    
    if (!paymentConfirmed) {
      throw new RuntimeException("결제 확인에 실패했습니다.");
    }

    seatReservationService.validateSeatAvailability(request.seatIds());

    Member member = memberRepository.findById(request.userId())
        .orElseThrow(() -> new RuntimeException("회원을 찾을 수 없습니다."));
    
    PerformanceSchedule performanceSchedule = performanceScheduleRepository.findById(request.performanceScheduleId())
        .orElseThrow(() -> new RuntimeException("공연 일정을 찾을 수 없습니다."));

    Booking booking = createBooking(request, member, performanceSchedule);
    bookingRepository.save(booking);

    Payment payment = createPayment(request, booking);
    paymentRepository.save(payment);

    seatReservationService.reserveSeats(request, booking);

    List<String> bookingNumbers = booking.getBookingSeats().stream()
        .map(BookingSeat::getBookingNumber)
        .toList();
    
    log.info("결제 성공 처리 완료 - orderId: {}, bookingNumbers: {}", request.orderId(), bookingNumbers);
    
    return new PaymentSuccessResponse(
        booking.getId(),
        request.orderId(),
        bookingNumbers,
        Status.COMPLETED
    );
  }
  
  private Booking createBooking(PaymentSuccessRequest request, Member member, PerformanceSchedule performanceSchedule) {
    Booking booking = new Booking(
        request.orderId(),
        request.seatCount(),
        request.amount(),
        PaymentMethod.TOSS,
        request.paymentKey(),
        member,
        performanceSchedule
    );
    booking.updateBookingStatus(CONFIRMED);
    return booking;
  }
  
  private Payment createPayment(PaymentSuccessRequest request, Booking booking) {
    Payment payment = new Payment(
        booking,
        request.paymentKey(),
        request.amount(),
        TOSS
    );
    payment.completePayment();
    return payment;
  }
  

  @Transactional
  public PaymentCancelResponse cancelPayment(PaymentCancelRequest request) {

    Booking booking = bookingRepository.findById(request.getBookingId())
        .orElseThrow(() -> new PaymentException("예매 정보를 찾을 수 없습니다."));

    Payment payment = paymentRepository.findByBooking(booking)
        .orElseThrow(() -> new PaymentException("결제 정보를 찾을 수 없습니다."));

    if (payment.isCancelled()) {
      throw new PaymentException("이미 취소된 결제입니다.");
    }

    int cancellationFee = refundService.processRefund(payment, request.getCancelAmount(), request.getCancelReason());

    payment.cancelPayment();

    seatReservationService.releaseSeats(booking);

    booking.cancelBooking(cancellationFee);

    log.info("결제 취소 처리 완료 - bookingId: {}", request.getBookingId());

    return new PaymentCancelResponse(request.getBookingId(), "결제가 성공적으로 취소되었습니다");
  }

}