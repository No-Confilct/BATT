package ssafy.batt.api.service.booking.response;

import static lombok.AccessLevel.PRIVATE;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import ssafy.batt.domain.booingSeat.BookingSeat;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.booking.PaymentMethod;
import ssafy.batt.domain.booking.Status;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.seat.Grade;

@Getter
@AllArgsConstructor(access = PRIVATE)
public class BookingDetailResponse {

  private String posterImageUrl;
  private String title;
  private String venueName;
  private List<String> bookingNumbers;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime bookingCreatedAt;

  @JsonFormat(pattern = "yyyy-MM-dd")
  private LocalDate performanceDate;

  @JsonFormat(pattern = "HH:mm")
  private LocalTime performanceTime;

  private LocalDateTime cancellationDeadline;
  private String memberName;
  private Status status;
  private PaymentMethod paymentMethod;
  private int totalAmount;
  private int seatCount;
  private List<SeatDetail> seatDetails;

  @Getter
  @AllArgsConstructor(access = PRIVATE)
  public static class SeatDetail {

    private Grade grade;
    private String number;
    private int price;
  }

  public static BookingDetailResponse of(Member member, Booking booking) {
    List<String> bookingNumbers = booking.getBookingSeats().stream()
        .map(BookingSeat::getBookingNumber)
        .toList();

    return new BookingDetailResponse(
        booking.getPerformanceSchedule().getPerformance().getPosterImageUrl(),
        booking.getPerformanceSchedule().getPerformance().getTitle(),
        booking.getPerformanceSchedule().getPerformance().getVenueName(),
        bookingNumbers,
        booking.getCreatedAt(),
        booking.getPerformanceSchedule().getPerformanceDate(),
        booking.getPerformanceSchedule().getPerformanceTime(),
        booking.getCancelledDate(),
        member.getName(),
        booking.getStatus(),
        booking.getPaymentMethod(),
        booking.getTotalAmount(),
        booking.getSeatCount(),
        booking.getBookingSeats().stream()
            .map(seat -> new SeatDetail(
                seat.getSeat().getGrade(),
                generateFormattingSeatNumber(seat),
                seat.getPrice())
            ).toList()
    );
  }

  private static String generateFormattingSeatNumber(BookingSeat bookingSeat) {
    return String.format("%d층 %s구역 %d열 %d번",
        bookingSeat.getSeat().getFloor(),
        bookingSeat.getSeat().getZone(),
        bookingSeat.getSeat().getRow(),
        bookingSeat.getSeat().getNumber()
    );
  }
}