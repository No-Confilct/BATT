package ssafy.batt.api.controller.seat.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import ssafy.batt.domain.seat.Grade;
import ssafy.batt.domain.seat.Status;

@Getter
@AllArgsConstructor
public class SeatResponse {

  private Long seatId;
  private Integer seatRow;
  private Integer seatNumber;
  private Grade seatGrade;
  private Integer floor;
  private String zone;
  private Integer price;
  private String x;
  private String y;
  private Status status;
  private Long heldByUserId;

}