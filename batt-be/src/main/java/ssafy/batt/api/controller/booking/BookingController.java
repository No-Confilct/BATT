package ssafy.batt.api.controller.booking;

import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import ssafy.batt.api.controller.booking.request.BookingTransferCreateRequest;
import ssafy.batt.api.controller.booking.response.SnowflakeResponse;
import ssafy.batt.api.service.booking.BookingService;
import ssafy.batt.api.service.booking.request.BookingTransferCreateServiceRequest;
import ssafy.batt.api.controller.booking.response.BookingDetailResponse;
import ssafy.batt.common.jwt.JwtTokenValidator;
import ssafy.batt.common.snowflake.Snowflake;
import ssafy.batt.domain.member.Member;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/bookings")
public class BookingController {

  private final BookingService bookingService;
  private final JwtTokenValidator jwtTokenValidator;
  private final Snowflake snowflake;

  @GetMapping(params = "memberId")
  public ResponseEntity<Object> getMyPageBookingInfo(
      Member member,
      Optional<Integer> page,
      Optional<Integer> size,
      @RequestParam Long memberId
  ) {
    Object myPageBookingResponse = bookingService.getMyPageBookingInfo(page, size, member, memberId);
    return ResponseEntity.ok().body(myPageBookingResponse);
  }

  @GetMapping(params = {"memberId", "bookingId"})
  public ResponseEntity<BookingDetailResponse> getBookingDetailInfo(
      Member member,
      @RequestParam Long memberId,
      @RequestParam Long bookingId
  ) {
    BookingDetailResponse bookingDetailResponse = bookingService.getBookingDetailInfo(member, memberId, bookingId);
    return ResponseEntity.ok().body(bookingDetailResponse);
  }

  @PostMapping("/{bookingId}/transfers")
  public ResponseEntity<HttpStatus> createTransfer(
      Member member,
      @PathVariable Long bookingId,
      @RequestBody BookingTransferCreateRequest request
  ) {
    bookingService.createTransfer(member, BookingTransferCreateServiceRequest.from(request), bookingId);
    return ResponseEntity.ok().build();
  }

  @GetMapping("/snowflake/generate")
  public ResponseEntity<SnowflakeResponse> generateReservationId() {
    String snowflakeId = formattingReservationId(snowflake.nextId());
    return ResponseEntity.ok().body(new SnowflakeResponse(snowflakeId));
  }

  private String formattingReservationId(long snowflakeId) {
    String id = String.format("%016d", snowflakeId);
    return id.replaceAll("(\\d{4})(?=\\d)", "$1-");
  }
}