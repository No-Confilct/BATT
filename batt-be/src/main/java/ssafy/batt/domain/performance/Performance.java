package ssafy.batt.domain.performance;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;
import static ssafy.batt.domain.performance.Status.SCHEDULE;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import ssafy.batt.domain.BaseEntity;
import ssafy.batt.domain.review.Review;
import ssafy.batt.domain.schedule.PerformanceSchedule;

@Entity
@Getter
@Table(name = "performance")
public class Performance extends BaseEntity {

  @Id
  @GeneratedValue(strategy = IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String title;

  @Column(columnDefinition = "TEXT")
  private String description;

  @Enumerated(STRING)
  private Genre genre;

  private String venueName;

  private String venueAddress;

  private Integer durationMinute;

  private Integer ageRestriction;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime performanceStartDate;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime performanceEndDate;

  private String posterImageUrl;

  private String descriptionUrl;

  @Enumerated(STRING)
  private Status status = SCHEDULE;

  @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
  private LocalDateTime bookingOpenDate;

  @OneToMany(mappedBy = "performance")
  private final List<PerformanceSchedule> schedules = new ArrayList<>();

  @OneToMany(mappedBy = "performance")
  private final List<Review> reviews = new ArrayList<>();

}
