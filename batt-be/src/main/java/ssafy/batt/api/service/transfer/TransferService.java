package ssafy.batt.api.service.transfer;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import ssafy.batt.api.controller.transfer.TransferSortType;
import ssafy.batt.api.controller.transfer.response.TransferDetailPageResponse;
import ssafy.batt.api.controller.transfer.response.TransferPageResponse;
import ssafy.batt.api.service.transfer.response.TransferDetailResponse;
import ssafy.batt.api.service.transfer.response.TransferResponse;
import ssafy.batt.domain.transfer.TransferRepository;

@Service
@RequiredArgsConstructor
public class TransferService {

  private final TransferRepository transferRepository;
  private final TransferSseService transferSseService;

  public TransferPageResponse getPerformanceTransferTickets(Pageable pageable, TransferSortType sortType) {
    Page<TransferResponse> transferResponses = transferRepository.getPerformanceTransferTickets(pageable, sortType);
    return TransferPageResponse.from(transferResponses);
  }

  public TransferDetailPageResponse getPerformanceTransferTicketDetails(Pageable pageable, Long performanceId) {
    Page<TransferDetailResponse> transferDetailResponses =
        transferRepository.getPerformanceTransferTicketDetails(pageable, performanceId);
    return TransferDetailPageResponse.from(transferDetailResponses);
  }
}
