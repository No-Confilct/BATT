package ssafy.batt.api.service.booking.response;

import static lombok.AccessLevel.PRIVATE;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.data.domain.Page;

@Getter
@AllArgsConstructor(access = PRIVATE)
public class BookingPageResponse {

  private final PageInfo pageInfo;
  private final List<BookingResponse> bookings;

  @Getter
  @AllArgsConstructor(access = PRIVATE)
  public static class PageInfo {

    private long totalElements;
    private int totalPages;
    private int currentPage;
    private int pageSize;
  }

  public static BookingPageResponse from(Page<ssafy.batt.api.controller.booking.response.BookingPageResponse> bookingResponse) {

    PageInfo pageInfo = new PageInfo(
        bookingResponse.getTotalElements(),
        bookingResponse.getTotalPages(),
        bookingResponse.getNumber(),
        bookingResponse.getSize()
    );

    List<BookingResponse> bookings = bookingResponse.getContent().stream()
        .map(controllerResponse -> new BookingResponse(
            controllerResponse.getId(),
            controllerResponse.getTitle(),
            controllerResponse.getBookingNumber(),
            java.time.LocalDateTime.of(controllerResponse.getPerformanceDate(), controllerResponse.getPerformanceTime()),
            controllerResponse.getSeatCount(),
            controllerResponse.getVenueName(),
            controllerResponse.getStatus(),
            controllerResponse.getBookingCreatedAt()
        ))
        .toList();
    
    return new BookingPageResponse(pageInfo, bookings);
  }
}