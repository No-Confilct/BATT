package ssafy.batt.domain.booingSeat;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import ssafy.batt.domain.booking.Booking;
import java.util.List;

@Repository
public interface BookingSeatRepository extends JpaRepository<BookingSeat, Integer> {
    
    List<BookingSeat> findByBooking(Booking booking);
    
    boolean existsBySeatId(Long seatId);
}
