package ssafy.batt.api.service.payment;

import java.security.SecureRandom;
import org.springframework.stereotype.Component;

@Component
public class BookingNumberGenerator {

  private static final String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  private static final SecureRandom random = new SecureRandom();
  
  public String generateBookingNumber(Long performanceScheduleId) {
    String encrypted8Chars = generateRandomString();
    return "B" + encrypted8Chars + performanceScheduleId;
  }
  
  private String generateRandomString() {
    StringBuilder sb = new StringBuilder(8);
    for (int i = 0; i < 8; i++) {
      sb.append(CHARACTERS.charAt(random.nextInt(CHARACTERS.length())));
    }
    return sb.toString();
  }
}