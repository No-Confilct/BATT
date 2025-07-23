interface Props {
    x: number
    y: number
    onClick: () => void
    isSelected: boolean
    fillColor: string
}

export default function Seat({
    x, 
    y, 
    onClick, 
    isSelected,
    fillColor,
}: Props) {
    console.log(isSelected)
    return (
        <rect
            x={x}
            y={y}
            width={15}
            height={15}
            fill={fillColor}
            stroke={isSelected ? 'black' : 'none'}
            strokeWidth={2}
            rx={0}
            ry={0}
            onClick={() => onClick()}
            style={{ cursor: 'pointer' }}
        />
    )
}