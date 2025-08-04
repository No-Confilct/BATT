package ssafy.batt.domain.booking;

import static ssafy.batt.domain.booking.QBooking.booking;
import static ssafy.batt.domain.member.QMember.member;
import static ssafy.batt.domain.performance.QPerformance.performance;
import static ssafy.batt.domain.schedule.QPerformanceSchedule.performanceSchedule;

import com.querydsl.core.types.Projections;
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

    List<BookingResponse> content = queryFactory
        .select(Projections.constructor(BookingResponse.class,
            booking.id,
            booking.performanceSchedule.performance.title,
            booking.bookingNumber,
            booking.performanceSchedule.performance.performanceStartDate,
            booking.performanceSchedule.performance.performanceEndDate,
            booking.seatCount,
            booking.performanceSchedule.performance.venueName,
            booking.status,
            booking.createdAt
        ))
        .from(booking)
        .innerJoin(booking.member, member)
        .innerJoin(booking.performanceSchedule, performanceSchedule)
        .where(booking.member.id.eq(memberId))
        .orderBy(booking.createdAt.desc())
        .offset(pageable.getOffset())
        .limit(pageable.getPageSize())
        .fetch();

    Long countResult = queryFactory
        .select(booking.count())
        .from(booking)
        .where(booking.member.id.eq(memberId))
        .fetchOne();

    long total = countResult != null ? countResult : 0L;
    return new PageImpl<>(content, pageable, total);
  }
}