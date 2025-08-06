package ssafy.batt.domain.booking;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;
import static ssafy.batt.domain.booking.Status.PENDING;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import ssafy.batt.domain.BaseEntity;
import ssafy.batt.domain.booingSeat.BookingSeat;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.payment.Payment;
import ssafy.batt.domain.review.Review;
import ssafy.batt.domain.schedule.PerformanceSchedule;
import ssafy.batt.domain.transfer.Transfer;

@Entity
@Getter
@Table(name = "booking")
public class Booking extends BaseEntity {

  @Id
  @GeneratedValue(strategy = IDENTITY)
  private Long id;

  @Column(unique = true, nullable = false)
  private String orderId;

  private Integer seatCount;

  private Integer totalAmount;

  @Enumerated(STRING)
  private Status status = PENDING;

  @Enumerated(STRING)
  private PaymentMethod paymentMethod;

  private String paymentKey;

  private LocalDateTime cancelledDate;

  private Integer cancellationFee;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "member_id", nullable = false)
  private Member member;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "performance_schedule_id", nullable = false)
  private PerformanceSchedule performanceSchedule;

  @OneToMany(mappedBy = "booking")
  private final List<BookingSeat> bookingSeats = new ArrayList<>();

  @OneToMany(mappedBy = "booking")
  private final List<Payment> payments = new ArrayList<>();

  @OneToMany(mappedBy = "booking")
  private final List<Transfer> transfers = new ArrayList<>();

  @OneToMany(mappedBy = "booking")
  private final List<Review> reviews = new ArrayList<>();

  protected Booking() {}

  public Booking(String orderId, Integer seatCount, Integer totalAmount, 
                 PaymentMethod paymentMethod, String paymentKey, Member member, 
                 PerformanceSchedule performanceSchedule) {
    this.orderId = orderId;
    this.seatCount = seatCount;
    this.totalAmount = totalAmount;
    this.paymentMethod = paymentMethod;
    this.paymentKey = paymentKey;
    this.member = member;
    this.performanceSchedule = performanceSchedule;
  }

  public void confirmBooking() {
    this.status = Status.CONFIRMED;
  }

  public void cancelBooking() {
    this.status = Status.CANCELLED;
    this.cancelledDate = LocalDateTime.now();
  }
}