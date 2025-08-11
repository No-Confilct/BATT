package ssafy.batt.api.service.bid;

import static ssafy.batt.common.exception.bid.BidErrorCode.BID_ALREADY_EXISTS;
import static ssafy.batt.common.exception.bid.BidErrorCode.BID_PRICE_TOO_LOW;
import static ssafy.batt.common.exception.transfer.TransferErrorCode.TRANSFER_ALREADY_CLOSED;
import static ssafy.batt.common.exception.transfer.TransferErrorCode.TRANSFER_NOT_FOUND;
import static ssafy.batt.domain.coin.TransactionType.BID_FAIL;
import static ssafy.batt.domain.coin.TransactionType.BID_SUCCESS;
import static ssafy.batt.domain.transfer.Status.ACTIVE;

import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.coin.response.RemainCoinResponse;
import ssafy.batt.api.service.bid.request.BidCreateServiceRequest;
import ssafy.batt.api.service.coin.CoinService;
import ssafy.batt.api.service.transfer.TransferSseService;
import ssafy.batt.api.service.transfer.response.TransferDetailResponse;
import ssafy.batt.common.exception.bid.BidException;
import ssafy.batt.common.exception.transfer.TransferException;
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

  private final CoinService coinService;
  private final BidRepository bidRepository;
  private final MemberRepository memberRepository;
  private final TransferRepository transferRepository;
  private final TransferSseService transferSseService;

  @Transactional
  public void createBid(BidCreateServiceRequest request, Member bidder, Long transferId) {

    Transfer transfer = transferRepository.findById(transferId).orElseThrow(
        () -> new TransferException(TRANSFER_NOT_FOUND)
    );

    if (transfer.getStatus() != ACTIVE) {
      throw new TransferException(TRANSFER_ALREADY_CLOSED);
    }

    if (request.coin() <= transfer.getCurrentHighestBid()) {
      throw new BidException(BID_PRICE_TOO_LOW);
    }

    bidRepository
        .findFirstByTransferIdOrderByBidAmountDesc(transferId).ifPresent(
            currentHighestBid -> {
              Member currentHighestBidder = memberRepository.findByEmail(currentHighestBid.getBidder().getEmail());
              if (StringUtils.equals(currentHighestBidder.getEmail(), bidder.getEmail())) {
                throw new BidException(BID_ALREADY_EXISTS);
              }
              coinService.updateCoinTransaction(currentHighestBidder, currentHighestBid.getBidAmount(), BID_FAIL);
            }
        );

    bidRepository.save(Bid.of(transfer, bidder, request.coin()));
    coinService.updateCoinTransaction(bidder, -request.coin(), BID_SUCCESS);
    transfer.updateHighestBid(request.coin());

    Long performanceId = transfer.getBooking().getPerformanceSchedule().getPerformance().getId();
    TransferDetailResponse transferDetailResponse = TransferDetailResponse
        .from(transfer, transfer.getBooking(), new RemainCoinResponse(bidder.getCoinBalance()));
    transferSseService.sendUpdate(performanceId, transferDetailResponse);
  }
}