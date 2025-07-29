import type { Seat } from "../../../../types/Seat"
import { Grid } from "@mui/material"
import SelectedSeatsList from "./SelectedSeatsList"
import SeatMap from "./SeatMap"

interface Props {
  seats: Seat[]
  selectedSeats: Seat[]
  setSelectedSeats: React.Dispatch<React.SetStateAction<Seat[]>>
}

export default function ChoosingSeats({
  seats,
  selectedSeats,
  setSelectedSeats,
}: Props) {
  return (
    <Grid
      container
      spacing={1}
    >
      <Grid
        size={8}
        sx={{
          paddingLeft: "30px",
        }}
      >
        <SeatMap
          seats={seats}
          selectedSeats={selectedSeats}
          setSelectedSeats={setSelectedSeats}
        />
      </Grid>
      <Grid
        size={4}
        sx={{
          borderLeft: "1px solid #ccc",
          padding: "20px",
        }}>
        <SelectedSeatsList
          selectedSeats={selectedSeats}
          onRemoveSeat={(id) => {
            setSelectedSeats((prev) => prev.filter((seat) => seat.id !== id))
          }}
        />
      </Grid>
    </Grid>
  )
}