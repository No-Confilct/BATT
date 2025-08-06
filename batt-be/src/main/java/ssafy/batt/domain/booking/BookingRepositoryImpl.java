package ssafy.batt.domain.booking;

import static ssafy.batt.domain.booking.QBooking.booking;
import static ssafy.batt.domain.member.QMember.member;
import static ssafy.batt.domain.performance.QPerformance.performance;
import static ssafy.batt.domain.schedule.QPerformanceSchedule.performanceSchedule;

import com.querydsl.jpa.impl.JPAQueryFactory;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import ssafy.batt.api.service.booking.response.BookingResponse;

@RequiredArgsConstructor
public class BookingRepositoryImpl implements BookingRepositoryCustom {

  private final JPAQueryFactory queryFactory;

  @Override
  public Page<BookingResponse> getMyPageBookingsBy(Pageable pageable, Long memberId) {
    List<Booking> bookings = queryFactory
        .selectFrom(booking)
        .innerJoin(booking.performanceSchedule, performanceSchedule).fetchJoin()
        .innerJoin(booking.performanceSchedule.performance, performance).fetchJoin()
        .leftJoin(booking.bookingSeats).fetchJoin()
        .where(booking.member.id.eq(memberId))
        .orderBy(booking.createdAt.desc())
        .offset(pageable.getOffset())
        .limit(pageable.getPageSize())
        .fetch();

    List<BookingResponse> content = bookings.stream()
        .map(this::convertToBookingResponse)
        .toList();

    Long countResult = queryFactory
        .select(booking.count())
        .from(booking)
        .where(booking.member.id.eq(memberId))
        .fetchOne();

    long total = countResult != null ? countResult : 0L;
    return new PageImpl<>(content, pageable, total);
  }

  private BookingResponse convertToBookingResponse(Booking booking) {
    List<String> bookingNumbers = booking.getBookingSeats().stream()
        .map(bookingSeat -> bookingSeat.getBookingNumber())
        .toList();

    return new BookingResponse(
        booking.getId(),
        booking.getPerformanceSchedule().getPerformance().getTitle(),
        bookingNumbers,
        booking.getPerformanceSchedule().getPerformance().getPerformanceStartDate(),
        booking.getPerformanceSchedule().getPerformance().getPerformanceEndDate(),
        booking.getSeatCount(),
        booking.getPerformanceSchedule().getPerformance().getVenueName(),
        booking.getStatus(),
        booking.getCreatedAt()
    );
  }
}