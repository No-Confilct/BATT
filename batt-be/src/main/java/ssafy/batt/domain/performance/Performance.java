package ssafy.batt.domain.performance;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;

import jakarta.persistence.CascadeType;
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

  private String posterImageUrl;

  private String descriptionUrl;

  @Enumerated(STRING)
  private Status status = Status.SCHEDULE;

  private LocalDateTime bookingOpenDate;

  @OneToMany(mappedBy = "performance", cascade = CascadeType.ALL)
  private final List<PerformanceSchedule> schedules = new ArrayList<>();

  @OneToMany(mappedBy = "performance", cascade = CascadeType.ALL)
  private final List<Review> reviews = new ArrayList<>();

}
