package ssafy.batt.domain.performance;

import org.springframework.data.domain.Pageable;
import ssafy.batt.api.service.performance.response.PerformanceServiceResponse;

public interface PerformanceRepositoryCustom {
    PerformanceServiceResponse findPerformancesWithSort(String sort, Status status, Pageable pageable);
}