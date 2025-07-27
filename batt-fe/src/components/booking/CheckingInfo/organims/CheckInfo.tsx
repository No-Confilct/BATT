import BookingInfoForm from "../molecules/BookingInfoForm";
import TsAndCs from "../molecules/TsAndCs";

export default function CheckInfo() {
  return (
    <div
      style={{
        margin: "20px",
        padding: "20px",
        overflowY: "auto",
      }}
    >
      <BookingInfoForm />
      <TsAndCs />
    </div>
  )
}