import { Grid } from "@mui/material";
import Header from "../components/booking/Header.tsx";
import SeatMap from "../components/booking/ChoosingSeats/organism/SeatMap.tsx";
import { useState } from "react";
import SelectedSeatsList from "../components/booking/ChoosingSeats/organism/SelectedSeatsList.tsx";
import type { Seat } from "../types/Seat.ts";
import seatData from "@/assets/seats.json"; // Assuming you have a JSON file with seat data
import CheckInfo from "../components/booking/CheckingInfo/organims/CheckInfo.tsx";
const seats: Seat[] = (seatData as any[]).map(seat => ({
  ...seat,
  seatClass: seat.seatClass as Seat['seatClass'],
}))

export default function BookingPage() {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  // const sampeleSeats: Seat[] = seats

  return (
    <Grid
      container
      spacing={2}
    // sx={{
    //   position: "relative",
    //   boxSizing: "border-box",
    // }}
    >
      <Grid size={12}>
        <Header />
      </Grid>
      <Grid
        size={8}
      >
        <CheckInfo />
        {/* <SeatMap
          seats={seats}
          selectedSeats={selectedSeats}
          setSelectedSeats={setSelectedSeats}
        /> */}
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
