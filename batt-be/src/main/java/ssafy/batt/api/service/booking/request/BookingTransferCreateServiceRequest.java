package ssafy.batt.api.service.booking.request;

import java.time.LocalDateTime;
import ssafy.batt.api.controller.booking.request.BookingTransferCreateRequest;

public record BookingTransferCreateServiceRequest(
    LocalDateTime transferEndDateTime
) {

  public static BookingTransferCreateServiceRequest from(BookingTransferCreateRequest request) {
    return new BookingTransferCreateServiceRequest(request.transferEndDateTime());
  }
}