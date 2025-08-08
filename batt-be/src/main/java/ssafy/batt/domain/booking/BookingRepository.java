package ssafy.batt.domain.booking;

import org.springframework.data.jpa.repository.JpaRepository;



public interface BookingRepository extends JpaRepository<Booking, Long>, BookingRepositoryCustom {

}