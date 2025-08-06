package ssafy.batt.api.controller.transfer;

import static org.springframework.http.HttpStatus.OK;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import ssafy.batt.api.controller.transfer.response.TransferDetailPageResponse;
import ssafy.batt.api.controller.transfer.response.TransferPageResponse;
import ssafy.batt.api.service.transfer.TransferService;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/transfers")
public class TransferController {

  private final TransferService transferService;

  @GetMapping(params = "sort")
  public ResponseEntity<TransferPageResponse> getPerformanceTransferTickets(
      Pageable pageable,
      @RequestParam(defaultValue = "POPULAR") TransferSortType sort
  ) {
    TransferPageResponse transferPageResponse = transferService.getPerformanceTransferTickets(pageable, sort);
    return ResponseEntity.status(OK).body(transferPageResponse);
  }

  @GetMapping(params = "performanceId")
  public ResponseEntity<TransferDetailPageResponse> getPerformanceTransferTicketDetails(
      Pageable pageable,
      @RequestParam Long performanceId
  ) {
    TransferDetailPageResponse transferDetailPageResponse =
        transferService.getPerformanceTransferTicketDetails(pageable, performanceId);
    return ResponseEntity.status(OK).body(transferDetailPageResponse);
  }
}
