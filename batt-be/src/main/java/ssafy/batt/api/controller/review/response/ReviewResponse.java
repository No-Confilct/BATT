package ssafy.batt.api.controller.review.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ReviewResponse {

  private Long id;

  private Long memberId;

  private Long bookingId;

  private Long performanceId;

  private String performanceTitle;

  private String email;

  private Double rating;

  private String content;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime createdAt;
}