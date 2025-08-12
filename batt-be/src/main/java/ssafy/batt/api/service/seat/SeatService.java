package ssafy.batt.api.service.seat;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.seat.response.SeatHoldResponse;
import ssafy.batt.api.controller.seat.response.SeatReleaseResponse;
import ssafy.batt.api.controller.seat.response.SeatResponse;
import ssafy.batt.common.exception.SeatHoldException;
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
          
          return SeatResponse.of(seat, effectiveStatus, heldByUserId);
        })
        .toList();
  }

  private Status determineEffectiveStatus(Status dbStatus, Long heldByUserId) {
    if (dbStatus == Status.RESERVED || heldByUserId != null) {
      return Status.RESERVED;
    } else {
      return Status.AVAILABLE;
    }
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

  @Transactional
  public SeatHoldResponse holdSeats(List<Long> seatIds, Long performanceScheduleId, Long userId) {
    List<Long> heldSeatIds = new ArrayList<>();
    List<Long> failedSeatIds = new ArrayList<>();
    
    for (Long seatId : seatIds) {
      if (holdSeat(seatId, userId)) {
        heldSeatIds.add(seatId);
      } else {
        failedSeatIds.add(seatId);
      }
    }
    
    if (!failedSeatIds.isEmpty()) {
      throw new SeatHoldException("요청하신 좌석 중 일부가 이미 다른 사용자에게 점유되었습니다.");
    }
    
    Instant holdExpiresAt = Instant.now().plus(seatRedisService.getHoldDuration());
    
    return new SeatHoldResponse(performanceScheduleId, heldSeatIds, failedSeatIds, holdExpiresAt);
  }

  @Transactional
  public SeatReleaseResponse releaseSeatHolds(List<Long> seatIds, Long userId) {
    List<Long> releasedSeatIds = new ArrayList<>();
    List<Long> failedSeatIds = new ArrayList<>();
    
    for (Long seatId : seatIds) {
      if (seatRedisService.isHeldBySameUser(seatId, userId)) {
        seatRedisService.releaseSeat(seatId);
        releasedSeatIds.add(seatId);
      } else {
        failedSeatIds.add(seatId);
      }
    }
    
    return new SeatReleaseResponse(releasedSeatIds, failedSeatIds);
  }

}