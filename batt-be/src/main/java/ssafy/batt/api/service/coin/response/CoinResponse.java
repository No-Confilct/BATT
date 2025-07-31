package ssafy.batt.api.service.coin.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import ssafy.batt.domain.coin.TransactionType;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class CoinResponse {

  private Long id;

  private Long amount;

  private String description;

  private TransactionType status;

  private Long remainingCoin;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime logCreatedAt;

}