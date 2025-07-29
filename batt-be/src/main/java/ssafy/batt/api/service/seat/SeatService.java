package ssafy.batt.api.service.seat;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.seat.response.SeatResponse;
import ssafy.batt.domain.seat.Seat;
import ssafy.batt.domain.seat.SeatRepository;
import ssafy.batt.domain.seat.Status;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SeatService {

  private final SeatRepository seatRepository;
  private final SeatRedisService seatRedisService;

  public List<SeatResponse> getSeatsByPerformanceScheduleId(Long performanceScheduleId) {
    List<Seat> seats = seatRepository.findByPerformanceScheduleId(performanceScheduleId);
    
    return seats.stream()
        .map(seat -> {
          Long heldByUserId = seatRedisService.getHoldingUser(seat.getId());
          Status effectiveStatus = determineEffectiveStatus(seat.getStatus(), heldByUserId);
          
          return new SeatResponse(
              seat.getId(),
              seat.getRow(),
              seat.getNumber(),
              seat.getGrade(),
              seat.getFloor(),
              seat.getZone(),
              seat.getPrice(),
              seat.getX(),
              seat.getY(),
              effectiveStatus,
              heldByUserId
          );
        })
        .toList();
  }

  private Status determineEffectiveStatus(Status dbStatus, Long heldByUserId) {
    if (dbStatus == Status.RESERVED) {
      return Status.RESERVED;
    }
    
    return heldByUserId != null ? Status.RESERVED : Status.AVAILABLE;
  }

  @Transactional
  public boolean holdSeat(Long seatId, Long userId) {
    Seat seat = seatRepository.findById(seatId)
        .orElseThrow(() -> new IllegalArgumentException("좌석을 찾을 수 없습니다."));
    
    if (seat.getStatus() == Status.RESERVED) {
      return false;
    }
    
    return seatRedisService.holdSeat(seatId, userId);
  }

  @Transactional
  public void releaseSeat(Long seatId, Long userId) {
    if (seatRedisService.isHeldBySameUser(seatId, userId)) {
      seatRedisService.releaseSeat(seatId);
    }
  }

  @Transactional
  public void extendSeatHold(Long seatId, Long userId) {
    seatRedisService.extendHold(seatId, userId);
  }

}