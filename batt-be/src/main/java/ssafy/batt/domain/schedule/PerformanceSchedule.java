package ssafy.batt.domain.schedule;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;
import static ssafy.batt.domain.schedule.Status.SCHEDULED;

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
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.performance.Performance;
import ssafy.batt.domain.seat.Seat;

@Entity
@Getter
@Table(name = "performance_schedule")
public class PerformanceSchedule extends BaseEntity {

  @Id
  @GeneratedValue(strategy = IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "performance_id", nullable = false)
  private Performance performance;

  private LocalDateTime showDate;

  private LocalDateTime showTime;

  private Integer totalSeat;

  private Integer availableSeat;

  @Enumerated(STRING)
  private Status status = SCHEDULED;

  private LocalDateTime performanceStartDate;

  private LocalDateTime performanceEndDate;

  @OneToMany(mappedBy = "performanceSchedule")
  private final List<Seat> seats = new ArrayList<>();

  @OneToMany(mappedBy = "performanceSchedule")
  private final List<Booking> bookings = new ArrayList<>();

}