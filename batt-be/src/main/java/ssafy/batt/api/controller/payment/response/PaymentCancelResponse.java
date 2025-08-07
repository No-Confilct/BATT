package ssafy.batt.api.controller.payment.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;

@Getter
public class PaymentCancelResponse {

    private Long bookingId;
    
    @JsonProperty("HTTP Status")
    private String httpStatus;

    public PaymentCancelResponse(Long bookingId, String httpStatus) {
        this.bookingId = bookingId;
        this.httpStatus = httpStatus;
    }
}