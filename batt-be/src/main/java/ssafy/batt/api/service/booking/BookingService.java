package ssafy.batt.api.service.booking;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.service.booking.response.BookingPageResponse;
import ssafy.batt.api.service.booking.response.BookingResponse;
import ssafy.batt.domain.booking.BookingRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookingService {

  private final BookingRepository bookingRepository;

  public BookingPageResponse getMyPageBookingInfo(Pageable pageable, Long memberId) {
    Page<BookingResponse> bookingResponses = bookingRepository.getMyPageBookingsBy(pageable, memberId);
    return BookingPageResponse.from(bookingResponses);
  }
}