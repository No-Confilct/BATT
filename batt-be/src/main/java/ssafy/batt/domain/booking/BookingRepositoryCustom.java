package ssafy.batt.domain.booking;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import ssafy.batt.api.controller.booking.response.BookingPageResponse;

public interface BookingRepositoryCustom {

  Page<BookingPageResponse> getMyPageBookingsBy(Pageable pageable, Long memberId);

}