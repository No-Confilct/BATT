import Seat from "../atom/Seat"

type Props = {
    id: number
    x: number
    y: number
    seatClass: string
    isSelected: boolean
    onClick: () => void;
}
const getColor = (seatClass: string) => {
    console.log(`Seat class: ${seatClass}`)
    switch (seatClass) {
        case 'VIP':
            return '#BA55D3'; // Purple
        case 'R':
            return '#1E90FF'; // Blue
        case 'S':
            return '#228B22'; // Green
        case 'A':
            return '#FF7F50'; 
        case 'B':
            return '#FFDEAD'; 
        default:
            return '#D3D3D3';
    }
}
export default function SeatItem({
    x,
    y,
    seatClass,
    isSelected,
    onClick,
}: Props) {
    const fillColor = getColor(seatClass)
    return <Seat
        x={x}
        y={y}
        fillColor={fillColor}
        isSelected={isSelected}
        onClick={onClick} />
}