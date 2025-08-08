package ssafy.batt.api.service.booking;

import static java.time.ZoneId.systemDefault;

import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.booking.response.BookingDetailResponse;
import ssafy.batt.api.controller.booking.response.BookingListResponse;
import ssafy.batt.api.controller.booking.response.BookingPageResponse;
import ssafy.batt.api.service.booking.request.BookingTransferCreateServiceRequest;
import ssafy.batt.api.service.transfer.TransferSchedulerService;
import ssafy.batt.api.service.transfer.TransferSseService;
import ssafy.batt.api.service.transfer.response.TransferDetailResponse;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.booking.BookingRepository;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.member.MemberRepository;
import ssafy.batt.domain.transfer.Transfer;
import ssafy.batt.domain.transfer.TransferRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookingService {

  private final TaskScheduler taskScheduler;
  private final MemberRepository memberRepository;
  private final BookingRepository bookingRepository;
  private final TransferRepository transferRepository;
  private final TransferSseService transferSseService;
  private final TransferSchedulerService transferSchedulerService;

  public Object getMyPageBookingInfo(
      Optional<Integer> page,
      Optional<Integer> size,
      Member member,
      Long memberId
  ) {
    if (isPagination(page, size)) {
      Pageable pageable = PageRequest.of(page.get(), size.get());
      return BookingPageResponse.from(bookingRepository.getMyPageBookingsBy(pageable, memberId));
    } else {
      return BookingListResponse.from(bookingRepository.getMyPageBookingsBy(memberId));
    }
  }

  public BookingDetailResponse getBookingDetailInfo(Member member, Long memberId, Long bookingId) {

    Member findMember = memberRepository.findById(memberId)
        .orElseThrow(
            () -> new IllegalArgumentException("존재하지 않는 회원입니다.")
        );

    Booking booking = bookingRepository.findById(bookingId)
        .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 예매입니다."));

    return BookingDetailResponse.of(findMember, booking);
  }

  @Transactional
  public void createTransfer(Member member, BookingTransferCreateServiceRequest request, Long bookingId) {

    Booking booking = bookingRepository.findById(bookingId).orElseThrow(
        () -> new IllegalArgumentException("존재하지 않는 예매입니다.")
    );

    Transfer transfer = transferRepository.save(Transfer.from(member, booking, request.transferEndDateTime()));
    TransferDetailResponse transferDetailResponse = TransferDetailResponse.from(transfer, booking);
    Long performanceId = booking.getPerformanceSchedule().getPerformance().getId();

    transferSseService.sendUpdate(performanceId, transferDetailResponse);
    taskScheduler.schedule(() -> transferSchedulerService.processTransferCompletion(transfer.getId()),
        transfer.getTransferEndDateTime().atZone(systemDefault()).toInstant());
  }

  private static boolean isPagination(Optional<Integer> page, Optional<Integer> size) {
    return page.isPresent() && size.isPresent();
  }
}