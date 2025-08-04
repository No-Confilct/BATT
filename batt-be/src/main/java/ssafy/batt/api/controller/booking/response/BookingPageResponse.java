package ssafy.batt.api.controller.booking.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import ssafy.batt.domain.booking.Status;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class BookingPageResponse {

    private Long id;
    private String title;
    private String bookingNumber;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate performanceDate;
    
    @JsonFormat(pattern = "HH:mm")
    private LocalTime performanceTime;
    
    private Integer seatCount;
    private String venueName;
    private Status status;
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime bookingCreatedAt;
}