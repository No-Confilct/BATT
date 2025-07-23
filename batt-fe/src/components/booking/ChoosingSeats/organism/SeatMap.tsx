import SeatItem from "../molecules/SeatItem"

const sampeleSeats = [
  { id: 1, x: 10, y: 10, seatClass: 'VIP' },
  { id: 2, x: 50, y: 10, seatClass: 'R' },
  { id: 3, x: 90, y: 10, seatClass: 'R' },
  { id: 4, x: 130, y: 10, seatClass: 'S' },
]
interface Props {
    selectedSeats: number[]
    setSelectedSeats: React.Dispatch<React.SetStateAction<number[]>>
}

export default function SeatMap({selectedSeats, setSelectedSeats}: Props) {
    const toggle = (id: number) => {
        setSelectedSeats((prev) =>
        prev.includes(id) ? prev.filter((s) => s!== id) : [...prev, id])
    }
    return (
        <svg width={800} height={600}>
            {sampeleSeats.map(seat => (
                <SeatItem
                    key={seat.id}
                    id={seat.id}
                    x={seat.x}
                    y={seat.y}
                    seatClass={seat.seatClass}
                    isSelected={selectedSeats.includes(seat.id)}
                    onClick={() => {
                        toggle(seat.id)
                        console.log(`Seat ${seat.id} clicked`)
                    }}
                />
            ))}

        </svg>
    )
}