package ssafy.batt.api.controller.seat.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import ssafy.batt.domain.seat.Grade;
import ssafy.batt.domain.seat.Seat;
import ssafy.batt.domain.seat.Status;

@Getter
@AllArgsConstructor
public class SeatResponse {

  private Long seatId;
  private String number;
  private Grade grade;
  private Integer price;
  private String x;
  private String y;
  private Status status;
  private Long heldByUserId;

  public static SeatResponse of(Seat seat, Status effectiveStatus, Long heldByUserId) {
    return new SeatResponse(
        seat.getId(),
        generateFormattingSeatNumber(seat),
        seat.getGrade(),
        seat.getPrice(),
        seat.getX(),
        seat.getY(),
        effectiveStatus,
        heldByUserId
    );
  }

  private static String generateFormattingSeatNumber(Seat seat) {
    return String.format("%d층 %s구역 %d열 %d번",
        seat.getFloor(),
        seat.getZone(),
        seat.getRow(),
        seat.getNumber()
    );
  }

}