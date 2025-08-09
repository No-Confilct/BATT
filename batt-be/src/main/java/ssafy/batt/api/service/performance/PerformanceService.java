package ssafy.batt.api.service.performance;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.performance.response.PerformanceListResponse;
import ssafy.batt.api.controller.performance.response.PerformanceScheduleResponse;
import ssafy.batt.api.controller.performance.response.PerformanceDetailResponse;
import ssafy.batt.api.service.performance.response.PerformanceServiceResponse;
import ssafy.batt.domain.performance.PerformanceRepository;
import ssafy.batt.domain.performance.Status;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PerformanceService {

    private final PerformanceRepository performanceRepository;

    public PerformanceListResponse getPerformances(String sort, int limit, int page, Status status, String keyword) {
        Pageable pageable = createPageable(page, limit);
        PerformanceServiceResponse serviceResponse = performanceRepository.findPerformancesWithSort(sort, status, keyword, pageable);
        
        return createPerformanceListResponse(serviceResponse, page, limit);
    }

    private Pageable createPageable(int page, int limit) {
        return PageRequest.of(page - 1, limit);
    }

    private PerformanceListResponse createPerformanceListResponse(PerformanceServiceResponse serviceResponse, int page, int limit) {
        List<PerformanceListResponse.PerformanceResponse> performances = mapToPerformanceResponses(serviceResponse.getPerformances());
        PerformanceListResponse.PageInfo pageInfo = createPageInfo(serviceResponse, page, limit);
        
        return new PerformanceListResponse(pageInfo, performances);
    }

    private List<PerformanceListResponse.PerformanceResponse> mapToPerformanceResponses(List<PerformanceServiceResponse.PerformanceInfo> performances) {
        return performances.stream()
                .map(this::mapToPerformanceResponse)
                .toList();
    }

    private PerformanceListResponse.PerformanceResponse mapToPerformanceResponse(PerformanceServiceResponse.PerformanceInfo info) {
        return new PerformanceListResponse.PerformanceResponse(
                info.getId(),
                info.getTitle(),
                info.getVenueName(),
                info.getGenre(),
                info.getPosterImageUrl(),
                info.getStatus(),
                info.getBookingOpenDate(),
                info.getPerformanceStartDate(),
                info.getPerformanceEndDate()
        );
    }

    private PerformanceListResponse.PageInfo createPageInfo(PerformanceServiceResponse serviceResponse, int page, int limit) {
        return new PerformanceListResponse.PageInfo(
                (int) serviceResponse.getTotalElements(),
                serviceResponse.getTotalPages(),
                page,
                limit
        );
    }

    public PerformanceScheduleResponse getPerformanceSchedule(Long performanceId) {
        return performanceRepository.findPerformanceScheduleById(performanceId);
    }

    public PerformanceDetailResponse getPerformanceDetail(Long performanceId) {
        return performanceRepository.findPerformanceDetailById(performanceId);
    }
}