package ssafy.batt.api.service.transfer;

import static ssafy.batt.domain.transfer.Status.ENDED;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.domain.bid.BidRepository;
import ssafy.batt.domain.transfer.Transfer;
import ssafy.batt.domain.transfer.TransferRepository;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TransferSchedulerService {

  private final BidRepository bidRepository;
  private final TransferRepository transferRepository;

  @Transactional
  public void processTransferCompletion(Long transferId) {

    log.info("경매 마감 로직 시작 -> transferId: {}", transferId);

    Transfer transfer = transferRepository.findById(transferId).orElseThrow(
        () -> new IllegalArgumentException("존재하지 않는 양도입니다.")
    );

    if (transfer.getStatus() == ENDED) {
      log.info("이미 마감된 양도입니다. transferId: {}", transferId);
      return;
    }


  }
}
