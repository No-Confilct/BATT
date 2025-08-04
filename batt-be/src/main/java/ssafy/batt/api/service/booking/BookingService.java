package ssafy.batt.api.service.booking;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.service.booking.response.BookingDetailResponse;
import ssafy.batt.api.service.booking.response.BookingPageResponse;
import ssafy.batt.api.service.booking.response.BookingResponse;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.booking.BookingRepository;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.member.MemberRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookingService {

  private final MemberRepository memberRepository;
  private final BookingRepository bookingRepository;

  public BookingPageResponse getMyPageBookingInfo(Pageable pageable, Long memberId) {
    Page<ssafy.batt.api.controller.booking.response.BookingPageResponse> bookingResponses = bookingRepository.getMyPageBookingsBy(pageable, memberId);
    return BookingPageResponse.from(bookingResponses);
  }

  public BookingDetailResponse getBookingDetailInfo(Long memberId, Long bookingId) {

    Member member = memberRepository.findById(memberId)
        .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 회원입니다."));

    Booking booking = bookingRepository.findById(bookingId)
        .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 예매입니다."));

    return BookingDetailResponse.of(member, booking);
  }
}