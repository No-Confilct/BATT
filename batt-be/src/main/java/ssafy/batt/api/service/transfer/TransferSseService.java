package ssafy.batt.api.service.transfer;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;
import ssafy.batt.api.service.transfer.response.TransferDetailResponse;

@Service
@RequiredArgsConstructor
@Slf4j
public class TransferSseService {

  private static final Long DEFAULT_TIMEOUT = 60L * 1000 * 60;
  private final Map<Long, SseEmitter> emitters = new ConcurrentHashMap<>();

  public SseEmitter subscribe(Long performanceId) {
    SseEmitter emitter = new SseEmitter(DEFAULT_TIMEOUT);

    try {
      emitter.send(
          SseEmitter.event()
              .name("connect")
              .data("Connection established with performanceId: " + performanceId));
    } catch (IOException e) {
      log.error("SSE 연결 시 초기 데이터 전송 실패", e);
    }

    emitter.onCompletion(() -> emitters.remove(performanceId));
    emitter.onTimeout(() -> emitters.remove(performanceId));
    emitter.onError(e -> {
      log.error("SSE 통신 중 오류 발생", e);
      emitters.remove(performanceId);
    });

    emitters.put(performanceId, emitter);

    log.info("새로운 SSE 연결 등록: performanceId={}", performanceId);
    return emitter;
  }

  public void sendUpdate(Long performanceId, TransferDetailResponse data) {
    if (emitters.containsKey(performanceId)) {
      SseEmitter emitter = emitters.get(performanceId);
      try {
        emitter.send(SseEmitter.event().name("update").data(data));
        log.info("SSE 데이터 전송 성공: performanceId={}", performanceId);
      } catch (IOException e) {
        log.error("SSE 데이터 전송 실패: performanceId={}", performanceId, e);
        emitter.completeWithError(e);
        emitters.remove(performanceId);
      }
    }
  }
}