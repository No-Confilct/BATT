package ssafy.batt.api.service.transfer.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Getter;


@Getter
@AllArgsConstructor
public class TransferResponse {

  private Long performanceId;

  private String posterImageUrl;

  private String title;

  private String venueName;

  @JsonFormat(pattern = "yyyy-MM-dd")
  private LocalDateTime performanceStartDate;

  @JsonFormat(pattern = "yyyy-MM-dd")
  private LocalDateTime performanceEndDate;

  private Long transferTicketCount;

}
