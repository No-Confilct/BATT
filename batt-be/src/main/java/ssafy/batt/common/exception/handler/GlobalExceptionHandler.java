package ssafy.batt.common.exception.handler;

import java.util.HashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import ssafy.batt.common.exception.SeatHoldException;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(SeatHoldException.class)
  public ResponseEntity<Map<String, String>> handleSeatHoldException(SeatHoldException e) {
    Map<String, String> response = new HashMap<>();
    response.put("message", e.getMessage());
    return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
  }
  
}