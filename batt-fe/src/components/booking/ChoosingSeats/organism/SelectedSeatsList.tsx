import SelectedSeatCard from "../molecules/SelectedSeatCard"

interface Props {
    selectedSeats: number[]
    onRemoveSeat: (id: number) => void
}

export default function SelectedSeatsList({
    selectedSeats,
    onRemoveSeat,
}: Props) {
    return (
        <div>
            <h3>선택한 좌석 <span>{selectedSeats.length}</span></h3>
            {selectedSeats.map((seatId) => (
                <SelectedSeatCard
                    key={seatId}
                    seatId={seatId}
                    onRemove={onRemoveSeat}
                />
            ))}
        </div>
    )
}