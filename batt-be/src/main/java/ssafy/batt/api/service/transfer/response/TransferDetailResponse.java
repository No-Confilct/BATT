package ssafy.batt.api.service.transfer.response;

import static com.fasterxml.jackson.annotation.JsonInclude.Include.*;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import ssafy.batt.api.controller.coin.response.RemainCoinResponse;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.transfer.Status;
import ssafy.batt.domain.transfer.Transfer;

@Getter
@AllArgsConstructor
@JsonInclude(NON_NULL)
public class TransferDetailResponse {

  private Long transferId;

  private Integer currentHighestBid;

  private Integer price;

  @JsonFormat(pattern = "yyyy-MM-dd")
  private LocalDate performanceDate;

  @JsonFormat(pattern = "HH:mm")
  private LocalTime performanceTime;

  private List<String> seatNumber;

  private Instant transferEndDateTime;

  private Status status;

  private RemainCoinResponse remainCoinResponse;

  private TransferDetailResponse(Transfer transfer, Booking booking, RemainCoinResponse remainCoinResponse) {
    this.transferId = transfer.getId();
    this.currentHighestBid = transfer.getCurrentHighestBid();
    this.price = booking.getTotalAmount();
    this.performanceDate = booking.getPerformanceSchedule().getPerformanceDate();
    this.performanceTime = booking.getPerformanceSchedule().getPerformanceTime();
    this.seatNumber = booking.getBookingSeats()
        .stream()
        .map(bookingSeat -> bookingSeat.getSeat().generateFormattingSeatNumber())
        .toList();
    this.transferEndDateTime = transfer.getTransferEndDateTime();
    this.status = transfer.getStatus();
    this.remainCoinResponse = remainCoinResponse;
  }

  public static TransferDetailResponse from(Transfer transfer, Booking booking, RemainCoinResponse remainCoinResponse) {
    return new TransferDetailResponse(transfer, booking, remainCoinResponse);
  }
}