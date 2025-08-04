import type { BookingInfo } from "../../../../types/BookingInfo";
import NextButton from "../../ChoosingSeats/atom/NextButton";

interface Props {
  bookingInfo: BookingInfo;
  isAllChecked: boolean;
  handleNext: () => void;
}
export default function TicketInfo({
  bookingInfo,
  isAllChecked,
  handleNext,
}: Props) {
  return (
    <div>
      <div>
        <h3>티켓 주문 상세</h3>
        <h4>{bookingInfo.performance}</h4>
        <p>
          {bookingInfo.date} {bookingInfo.time}
        </p>
        <p>{bookingInfo.theater}</p>
        <hr />
        <h4>총 {bookingInfo.selectedSeats.length}석 선택</h4>

        {bookingInfo.selectedSeats.map((seat) => (
          <p key={seat.seatId}>{seat.seatNumber}</p>
        ))}
        <h4>결제 정보</h4>
        <h3>총 {bookingInfo.price}원</h3>
      </div>
      <NextButton isAble={isAllChecked} onClick={handleNext} text="결제하기" />
    </div>
  );
}
