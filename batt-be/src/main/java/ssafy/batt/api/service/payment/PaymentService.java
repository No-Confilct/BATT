package ssafy.batt.api.service.payment;

import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.payment.request.PaymentCancelRequest;
import ssafy.batt.api.service.payment.request.PaymentSuccessServiceRequest;
import ssafy.batt.api.controller.payment.response.PaymentCancelResponse;
import ssafy.batt.api.service.payment.response.PaymentSuccessServiceResponse;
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
  public PaymentSuccessServiceResponse processPaymentSuccess(PaymentSuccessServiceRequest request) {

    java.util.Optional<Payment> existingPayment = paymentRepository.findByPaymentKey(request.paymentKey());
    if (existingPayment.isPresent()) {
      log.info("이미 처리된 결제 - paymentKey: {}", request.paymentKey());
      Booking existingBooking = existingPayment.get().getBooking();
      List<String> existingBookingNumbers = bookingSeatRepository.findByBooking(existingBooking)
          .stream()
          .map(BookingSeat::getBookingNumber)
          .toList();
      
      return new PaymentSuccessServiceResponse(
          existingBooking.getOrderId(),
          existingBookingNumbers,
          "COMPLETED"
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
    
    return new PaymentSuccessServiceResponse(
        request.orderId(),
        bookingNumbers,
        "COMPLETED"
    );
  }
  
  private Booking createBooking(PaymentSuccessServiceRequest request, Member member, PerformanceSchedule performanceSchedule) {
    Booking booking = new Booking(
        request.orderId(),
        request.seatCount(),
        request.amount(),
        PaymentMethod.TOSS,
        request.paymentKey(),
        member,
        performanceSchedule
    );
    booking.confirmBooking();
    return booking;
  }
  
  private Payment createPayment(PaymentSuccessServiceRequest request, Booking booking) {
    Payment payment = new Payment(
        booking,
        request.paymentKey(),
        request.amount(),
        ssafy.batt.domain.payment.Method.TOSS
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

    refundService.processRefund(payment, request.getCancelAmount(), request.getCancelReason());

    payment.cancelPayment();

    seatReservationService.releaseSeats(booking);

    booking.cancelBooking();

    log.info("결제 취소 처리 완료 - bookingId: {}", request.getBookingId());

    return new PaymentCancelResponse(request.getBookingId(), "200 OK");
  }

}