import type { Seat } from "../../../../types/Seat"
import NextButton from "../../ChoosingSeats/atom/NextButton"

interface Props {
    performance: string,
    date: string,
    time: string,
    location: string,
    seats: Seat[]
    price: number
}
export default function TicketInfo({
    performance,
    date,
    time,
    location,
    seats,
    price,
}:Props) {
    return (
        <div>
            <div>
                <h3>티켓 주문 상세</h3>
                <h4>{performance}</h4>
                <p>{date} {time}</p>
                <p>{location}</p>
                <hr />
                <h4>총 {seats.length}석 선택</h4>

                {seats.map(seat => (
                    <p>{seat.floor}층 {seat.row}열 {seat.column}번</p>
                ))}
                <h4>결제 정보</h4>
                <h3>총 {price}원</h3>
            </div>
            <NextButton
                isAble={false}
                text="결제하기"
            />
        </div>
    )
}