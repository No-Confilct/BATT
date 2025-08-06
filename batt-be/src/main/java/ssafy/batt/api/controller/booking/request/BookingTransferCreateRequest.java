package ssafy.batt.api.controller.booking.request;

import java.time.LocalDateTime;

public record BookingTransferCreateRequest(
    LocalDateTime transferEndDateTime
) {

}