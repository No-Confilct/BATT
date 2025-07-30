package ssafy.batt.api.service.seat;

import java.time.Duration;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SeatRedisService {

  private final RedisTemplate<String, Object> redisTemplate;
  
  private static final String SEAT_HOLD_PREFIX = "seat:hold:";
  private static final Duration HOLD_DURATION = Duration.ofMinutes(10);

  public boolean holdSeat(Long seatId, Long userId) {
    String key = SEAT_HOLD_PREFIX + seatId;
    
    Boolean success = redisTemplate.opsForValue()
        .setIfAbsent(key, userId, HOLD_DURATION);
    
    return Boolean.TRUE.equals(success);
  }

  public void releaseSeat(Long seatId) {
    String key = SEAT_HOLD_PREFIX + seatId;
    redisTemplate.delete(key);
  }

  public Long getHoldingUser(Long seatId) {
    String key = SEAT_HOLD_PREFIX + seatId;
    Object userId = redisTemplate.opsForValue().get(key);
    
    return userId != null ? Long.valueOf(userId.toString()) : null;
  }

  public boolean isHeldBySameUser(Long seatId, Long userId) {
    Long holdingUserId = getHoldingUser(seatId);
    return holdingUserId != null && holdingUserId.equals(userId);
  }

  public void extendHold(Long seatId, Long userId) {
    if (isHeldBySameUser(seatId, userId)) {
      String key = SEAT_HOLD_PREFIX + seatId;
      redisTemplate.expire(key, HOLD_DURATION);
    }
  }

  public Set<String> getAllHeldSeats() {
    return redisTemplate.keys(SEAT_HOLD_PREFIX + "*");
  }

  public Duration getHoldDuration() {
    return HOLD_DURATION;
  }

}