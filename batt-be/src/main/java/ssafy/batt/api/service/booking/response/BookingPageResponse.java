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

  public static BookingPageResponse from(Page<BookingResponse> bookingResponse) {

    PageInfo pageInfo = new PageInfo(
        bookingResponse.getTotalElements(),
        bookingResponse.getTotalPages(),
        bookingResponse.getNumber() + 1,
        bookingResponse.getSize()
    );

    List<BookingResponse> bookings = bookingResponse.getContent();
    return new BookingPageResponse(pageInfo, bookings);
  }
}