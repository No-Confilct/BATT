package ssafy.batt.common.exception.handler;

import java.util.HashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import ssafy.batt.common.exception.ErrorResponse;
import ssafy.batt.common.exception.BattException;
import ssafy.batt.common.exception.PaymentException;
import ssafy.batt.common.exception.SeatHoldException;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(BattException.class)
  protected ErrorResponse handleException(BattException e) {
    return ErrorResponse.of(e.getErrorCode());
  }

  @ExceptionHandler(SeatHoldException.class)
  public ResponseEntity<Map<String, String>> handleSeatHoldException(SeatHoldException e) {
    Map<String, String> response = new HashMap<>();
    response.put("message", e.getMessage());
    return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
  }

  @ExceptionHandler(PaymentException.class)
  public ResponseEntity<Map<String, String>> handlePaymentException(PaymentException e) {
    Map<String, String> response = new HashMap<>();
    response.put("message", e.getMessage());
    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
  }
}