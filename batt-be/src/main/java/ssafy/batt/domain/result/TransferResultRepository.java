package ssafy.batt.domain.result;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransferResultRepository extends JpaRepository<TransferResult, Long> {

}
