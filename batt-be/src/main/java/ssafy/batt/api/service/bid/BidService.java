package ssafy.batt.api.service.bid;

import static ssafy.batt.domain.transfer.Status.ACTIVE;

import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.service.bid.request.BidCreateServiceRequest;
import ssafy.batt.api.service.transfer.TransferSseService;
import ssafy.batt.api.service.transfer.response.TransferDetailResponse;
import ssafy.batt.common.jwt.JwtTokenValidator;
import ssafy.batt.domain.bid.Bid;
import ssafy.batt.domain.bid.BidRepository;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.member.MemberRepository;
import ssafy.batt.domain.transfer.Transfer;
import ssafy.batt.domain.transfer.TransferRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BidService {

  private final BidRepository bidRepository;
  private final MemberRepository memberRepository;
  private final TransferRepository transferRepository;
  private final JwtTokenValidator jwtTokenValidator;
  private final TransferSseService transferSseService;
  private final ApplicationEventPublisher eventPublisher;

  @Transactional
  public void createBid(BidCreateServiceRequest request, Member bidder, Long transferId) {

    Transfer transfer = transferRepository.findById(transferId)
        .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 양도 입니다."));

    // 3. 입찰 가능 여부 및 유효성 검증
    if (transfer.getStatus() != ACTIVE) {
      throw new IllegalArgumentException("입찰이 불가능한 상태입니다.");
    }

    // 새 입찰가가 현재 최고 입찰가보다 높은지 확인
    if (request.coin().compareTo(transfer.getCurrentHighestBid()) <= 0) {
      throw new IllegalArgumentException("입찰가는 현재 최고 입찰가보다 높아야 합니다.");
    }

    // 4. 새로운 입찰 생성 및 저장
    bidRepository.save(Bid.of(transfer, bidder, request.coin()));

    // 5. Transfer 엔티티의 최고 입찰가 갱신
    transfer.updateHighestBid(request.coin());

    // 6. ⭐️ SSE를 통해 실시간 업데이트 전송
    Long performanceId = transfer.getBooking().getPerformanceSchedule().getPerformance().getId();

    // 업데이트된 Transfer 정보를 담은 DTO 생성
    TransferDetailResponse transferDetailResponse = TransferDetailResponse.from(transfer, transfer.getBooking());

    // 해당 공연을 구독 중인 모든 클라이언트에게 변경된 데이터 전송x
    transferSseService.sendUpdate(performanceId, transferDetailResponse);
  }
}