import type { BookingInfo } from "../../../../types/BookingInfo"
import type { Seat } from "../../../../types/Seat"
import NextButton from "../../ChoosingSeats/atom/NextButton"

interface Props {
    bookingInfo : BookingInfo
    isAllChecked : boolean
}
export default function TicketInfo({
    bookingInfo, isAllChecked
}:Props) {
    console.log(isAllChecked)
    return (
        <div>
            <div>
                <h3>티켓 주문 상세</h3>
                <h4>{bookingInfo.performance}</h4>
                <p>{bookingInfo.date} {bookingInfo.time}</p>
                <p>{bookingInfo.theater}</p>
                <hr />
                <h4>총 {bookingInfo.seats.length}석 선택</h4>

                {bookingInfo.seats.map(seat => (
                    <p>{seat.floor}층 {seat.seatRow}열 {seat.seatNumber}번</p>
                ))}
                <h4>결제 정보</h4>
                <h3>총 {bookingInfo.price}원</h3>
            </div>
            <NextButton
                isAble={isAllChecked}
                text="결제하기"
            />
        </div>
    )
}