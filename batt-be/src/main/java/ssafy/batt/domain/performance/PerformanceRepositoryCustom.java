package ssafy.batt.domain.performance;

import org.springframework.data.domain.Pageable;
import ssafy.batt.api.service.performance.response.PerformanceServiceResponse;
import ssafy.batt.api.controller.performance.response.PerformanceScheduleResponse;

public interface PerformanceRepositoryCustom {
    PerformanceServiceResponse findPerformancesWithSort(String sort, Status status, Pageable pageable);
    PerformanceScheduleResponse findPerformanceScheduleById(Long performanceId);
}