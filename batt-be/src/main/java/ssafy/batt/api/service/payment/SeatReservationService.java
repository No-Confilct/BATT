package ssafy.batt.api.service.payment;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.payment.request.PaymentSuccessRequest;
import ssafy.batt.domain.booingSeat.BookingSeat;
import ssafy.batt.domain.booingSeat.BookingSeatRepository;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.seat.Seat;
import ssafy.batt.domain.seat.SeatRepository;
import ssafy.batt.common.snowflake.Snowflake;
import ssafy.batt.common.snowflake.SnowflakeFormatter;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class SeatReservationService {

    private final SeatRepository seatRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final Snowflake snowflake;
    private final SnowflakeFormatter snowflakeFormatter;

    public void validateSeatAvailability(List<Long> seatIds) {
        for (Long seatId : seatIds) {
            if (bookingSeatRepository.existsBySeatId(seatId)) {
                throw new RuntimeException("이미 예약된 좌석입니다. seatId: " + seatId);
            }
        }
        log.info("좌석 예약 가능 확인 완료 - seatIds: {}", seatIds);
    }

    @Transactional
    public void reserveSeats(PaymentSuccessRequest request, Booking booking) {
        List<Seat> seats = seatRepository.findAllById(request.seatIds());
        
        if (seats.size() != request.seatIds().size()) {
            throw new RuntimeException("일부 좌석을 찾을 수 없습니다.");
        }
        
        for (Seat seat : seats) {
            seat.reserve();
            
            String bookingNumber = snowflakeFormatter.formatId(snowflake.nextId());
            
            BookingSeat bookingSeat = new BookingSeat(
                booking,
                seat,
                bookingNumber,
                seat.getPrice()
            );
            
            bookingSeatRepository.save(bookingSeat);
            
            log.info("좌석 예약 완료 - seatId: {}, bookingNumber: {}, status: RESERVED", seat.getId(), bookingNumber);
        }
    }

    @Transactional
    public void releaseSeats(Booking booking) {
        List<BookingSeat> bookingSeats = bookingSeatRepository.findByBooking(booking);
        
        for (BookingSeat bookingSeat : bookingSeats) {
            bookingSeat.getSeat().release();
            log.info("좌석 해제 - seatId: {}, status: AVAILABLE", bookingSeat.getSeat().getId());
        }
        
        bookingSeatRepository.deleteAll(bookingSeats);
        log.info("예매좌석 정보 삭제 완료 - bookingId: {}, 해제된 좌석 수: {}", booking.getId(), bookingSeats.size());
    }
}