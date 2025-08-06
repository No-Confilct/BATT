import Header from "../components/booking/Header.tsx";
import { useEffect, useState } from "react";
// import seatData from "@/assets/seats.json"; // Assuming you have a JSON file with seat data
import ChoosingSeats from "../components/booking/ChoosingSeats/organism/ChoosingSeats.tsx";
import type { BookingInfo } from "../types/BookingInfo.ts";
import Confirmation from "../components/booking/CheckingInfo/organims/Confirmation.tsx";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getSeats, holdSeats } from "../api/booking.ts";
import type { SeatCoordinate } from "../types/SeatCoordinate.ts";
import { isAxiosError } from "axios";

// const seats: Seat[] = (seatData as any[]).map(seat => ({
//   ...seat,
//   seatGrade: seat.seatGrade as Seat['seatGrade'],
// }))
const memberId = 1;

export default function BookingPage() {
  const navigate = useNavigate();
  // const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const bookingInfo: BookingInfo = {
    selectedSeats: [],
    date: "2023-10-01",
    time: "19:00",
    price: 0,
    performance: "뮤지컬 멤피스",
    theater: "예술의 전당",
  };
  const [info, setInfo] = useState<BookingInfo>(bookingInfo);
  const [seats, setSeats] = useState<SeatCoordinate[]>([]);
  // const [userInfo, setUserInfo] = useState<User>({
  //   id: 1,
  //   name: "홍길동",
  //   birth: "1990-01-01",
  //   phoneNumber: "",
  //   email: "aa@naver.com",
  //   sex: "M",
  //   provider: "",
  // });
  const userInfo = {
    id: 1,
    name: "홍길동",
    birth: "1990-01-01",
    phoneNumber: "",
    email: "aa@naver.com",
    sex: "M",
    providerType: "",
  };
  const scheduleId = 4;
  useEffect(() => {
    // const saved = sessionStorage.getItem("")
    // if (saved) {
    //   const parsed = JSON.parse(saved)
    //   setInfo(parsed)
    // }

    const getSeatData = async function () {
      try {
        const seats = await getSeats(scheduleId);
        setSeats(seats);
      } catch (err) {
        console.log(`실패:${err}`);
      }
    };
    getSeatData();
  }, []);
  const [searchParams] = useSearchParams();
  const step = searchParams.get("step") || "seat";
  const handleHoldSeats = async () => {
    try {
      const result = await holdSeats(
        scheduleId,
        memberId,
        info.selectedSeats.map((s) => s.seatId),
      );
      if (result.failedSeatIds.length === 0) {
        navigate("/booking?step=confirm");
      } else {
        alert("이미 선택된 좌석입니다.");
        window.location.reload();
      }
      console.log(result);
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 409) {
        alert("이미 선택된 좌석입니다.");
        window.location.reload();
      }
      console.error(error);
    }
  };
  const goToPayment = function () {
    navigate("/payment", { state: { bookingData: info, userInfo } });
  };
  return (
    <div>
      <Header />
      <div>
        {step === "seat" && (
          <ChoosingSeats
            seats={seats}
            selectedSeats={info.selectedSeats}
            setInfo={setInfo}
            onClick={handleHoldSeats}
          />
        )}
        {step === "confirm" && (
          <Confirmation
            bookingInfo={info}
            handleNext={goToPayment}
            user={userInfo}
          />
        )}
      </div>
    </div>
  );
}
