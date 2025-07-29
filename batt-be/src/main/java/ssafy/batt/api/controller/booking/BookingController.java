package ssafy.batt.api.controller.booking;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import ssafy.batt.api.service.booking.BookingService;
import ssafy.batt.api.service.booking.response.BookingDetailResponse;
import ssafy.batt.api.service.booking.response.BookingPageResponse;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/bookings")
public class BookingController {

  private final BookingService bookingService;

  @GetMapping(params = "memberId")
  public ResponseEntity<BookingPageResponse> getMyPageBookingInfo(
      Pageable pageable,
      @RequestParam Long memberId
  ) {
    BookingPageResponse bookingPageResponse = bookingService.getMyPageBookingInfo(pageable, memberId);
    return ResponseEntity.ok().body(bookingPageResponse);
  }

  @GetMapping(params = {"memberId", "bookingId"})
  public ResponseEntity<BookingDetailResponse> getBookingDetailInfo(
      @RequestParam Long memberId,
      @RequestParam Long bookingId
  ) {
    BookingDetailResponse bookingDetailResponse = bookingService.getBookingDetailInfo(memberId, bookingId);
    return ResponseEntity.ok().body(bookingDetailResponse);
  }
}