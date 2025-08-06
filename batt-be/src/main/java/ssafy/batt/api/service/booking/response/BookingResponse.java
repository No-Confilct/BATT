package ssafy.batt.api.service.booking.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import ssafy.batt.domain.booking.Status;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {

  private Long bookingId;

  private String title;

  private List<String> bookingNumber;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime performanceStartDate;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime performanceEndDate;

  private Integer seatCount;

  private String venueName;

  private Status status;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime bookingCreatedAt;

}