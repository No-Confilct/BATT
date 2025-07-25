import BookingInfoForm from "../molecules/BookingInfoForm";

export default function CheckInfo() {
  return (
    <div
      style={{
        margin: "20px",
        padding: "20px",
        overflowY: "auto",
      }}
    >
      <h2>예매자 정보</h2>
      <BookingInfoForm />
    </div>
  )
}