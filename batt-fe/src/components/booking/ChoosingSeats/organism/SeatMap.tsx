import { IconButton } from "@mui/joy";
import type {Seat}  from "../../../../types/Seat"
import SeatItem from "../molecules/SeatItem"
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useState } from "react";
import type { SeatCoordinate } from "../../../../types/SeatCoordinate";

interface Props {
  seats: SeatCoordinate[]
  selectedSeats: Seat[]
  setSelectedSeats: React.Dispatch<React.SetStateAction<Seat[]>>
}



export default function SeatMap({ seats, selectedSeats, setSelectedSeats }: Props) {
  const [scale, setScale] = useState(1)
  const toggle = (seat: Seat) => {
    setSelectedSeats((prev) =>
      prev.find(s => s.seatId === seat.seatId) ? prev.filter((s) => s.seatId !== seat.seatId) : [...prev, seat])
  }
  return (
    <div>
      <div
        style={{
          width: "100%",
          height: "auto",
          overflow: "scroll",
          // scrollbarWidth: "none",
        }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0" }}>
          <svg
            viewBox="0 0 1000 600"
            width={800} 
            height={500}
            preserveAspectRatio="xMidYMid meet"
          >

            {seats.map(seat => (
              <SeatItem
                key={seat.id}
                id={seat.id}
                isAvailable={seat.status==='AVAILABLE' ? true : false}
                x={seat.x + 5}
                y={seat.y + 5}
                seatGrade={seat.seat.grade}
                isSelected={selectedSeats.some(s => s.seatId === seat.id)}
                onClick={() => {
                  toggle(seat.seat)
                  console.log(`Seat ${seat.id} clicked`)
                }}
              />
            ))}
          </svg>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
        }}>
        <IconButton aria-label="zoom-in">
          <AddIcon onClick={() => setScale((prev) => Math.min(prev + 0.2, 3))} />
        </IconButton>
        <IconButton aria-label="zoom-out">
          <RemoveIcon onClick={() => setScale((prev) => Math.max(prev - 0.2, 0.5))} />
        </IconButton>
      </div>
    </div>
  )
}