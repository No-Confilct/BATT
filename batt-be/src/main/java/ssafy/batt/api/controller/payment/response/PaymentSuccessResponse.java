package ssafy.batt.api.controller.payment.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentSuccessResponse {

  private Long bookingId;

  private String orderId;
  
  private List<String> bookingNumbers;
  
  private String paymentStatus;
}