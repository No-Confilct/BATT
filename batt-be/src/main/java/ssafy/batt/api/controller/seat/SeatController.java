package ssafy.batt.api.controller.seat;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ssafy.batt.api.controller.seat.response.SeatResponse;
import ssafy.batt.api.service.seat.SeatService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1")
public class SeatController {

  private final SeatService seatService;

  @GetMapping("/performance-schedules/{performanceScheduleId}/seats")
  public ResponseEntity<List<SeatResponse>> getSeats(
      @PathVariable Long performanceScheduleId) {
    
    List<SeatResponse> seats = seatService.getSeatsByPerformanceScheduleId(performanceScheduleId);
    return ResponseEntity.ok().body(seats);
  }

}