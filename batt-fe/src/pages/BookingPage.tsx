import Header from "../components/booking/Header.tsx";
import { useEffect, useState } from "react";
import type { Seat } from "../types/Seat.ts";
// import seatData from "@/assets/seats.json"; // Assuming you have a JSON file with seat data
import ChoosingSeats from "../components/booking/ChoosingSeats/organism/ChoosingSeats.tsx";
import type { BookingInfo } from "../types/BookingInfo.ts";
import Confirmation from "../components/booking/CheckingInfo/organims/Confirmation.tsx";
import { useSearchParams } from "react-router-dom";
import { getSeats } from "../api/booking.ts";


// const seats: Seat[] = (seatData as any[]).map(seat => ({
//   ...seat,
//   seatGrade: seat.seatGrade as Seat['seatGrade'],
// }))

export default function BookingPage() {
  const [seats, setSeats] = useState([])
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  // const sampeleSeats: Seat[] = seats
  const bookingInfo: BookingInfo = {
    seats: selectedSeats,
    date: "2023-10-01",
    time: "19:00",
    price: 50000,
    performance: "뮤지컬 멤피스",
    theater: "예술의 전당",
  }
  const scheduleId = 10
  useEffect(() => {
    const getSeatData = async function () {
      try {
        const res = await getSeats(scheduleId)
        console.log("좌석 받아오기")
        console.log(res.data);
        // setSeats(res.data)

      } catch (err) {
        console.log(`실패:${err}`)
      }
    }
    getSeatData()
  }, [])
  const [searchParams] = useSearchParams()
  const step = searchParams.get("step") || "seat"
  return (
    <div>
      <Header />
      <div>
        {step === "seat" &&
          <ChoosingSeats
            seats={seats}
            selectedSeats={selectedSeats}
            setSelectedSeats={setSelectedSeats}
          />}
        {step === "confirm" &&
          <Confirmation
            bookingInfo={bookingInfo}
          />
        }
      </div>

    </div>

  )
}
