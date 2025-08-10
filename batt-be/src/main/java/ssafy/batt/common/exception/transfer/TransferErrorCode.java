package ssafy.batt.common.exception.transfer;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import ssafy.batt.common.exception.ErrorCode;

@RequiredArgsConstructor
public enum TransferErrorCode implements ErrorCode {

  // 400 BAD REQUEST
  TRANSFER_NOT_FOUND(HttpStatus.BAD_REQUEST, "BATT501"),
  TRANSFER_ALREADY_CLOSED(HttpStatus.BAD_REQUEST, "BATT502");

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
