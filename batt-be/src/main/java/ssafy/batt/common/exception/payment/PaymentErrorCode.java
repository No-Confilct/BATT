package ssafy.batt.common.exception.payment;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.PAYMENT_REQUIRED;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import ssafy.batt.common.exception.ErrorCode;

@RequiredArgsConstructor
public enum PaymentErrorCode implements ErrorCode {

  // 400 BAD REQUEST
  PAYMENT_REQUEST_INVALID(BAD_REQUEST, "BATT801"),
  
  // 402 PAYMENT REQUIRED
  PAYMENT_FAILED(PAYMENT_REQUIRED, "BATT802");

  private final HttpStatus httpStatus;
  private final String code;

  @Override
  public HttpStatus getHttpStatus() {
    return httpStatus;
  }

  @Override
  public String getCode() {
    return code;
  }
}