import { Grid } from "@mui/material";
import type { BookingInfo } from "../../../../types/BookingInfo";
import TicketInfo from "../molecules/TicketInfo";
import BookinguserForm from "./BookingUserForm";
import { useState } from "react";
import type { User } from "../../../../types/User";

interface Props {
  user: User
  bookingInfo: BookingInfo,
  handleNext: () => void,
}

export default function Confirmation({
  bookingInfo,
  handleNext
}: Props) {
  console.log(bookingInfo)
  const sampleUser: User = {
    name: "홍길동",
    birthday: "1990-01-01",
    phone: "",
    email: "aa@naver.com",
  }
  const [userInfo, setUserInfo] = useState({
    user: sampleUser,
    agreed: false,
  })

  const isAllChecked =
    userInfo.user.name !== "" &&
    userInfo.user.birthday !== "" &&
    userInfo.user.phone !== "" &&
    userInfo.user.email !== "" &&
    userInfo.agreed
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
        <BookinguserForm
          userInfo={userInfo.user}
          setUserInfo={(field, value) => {
            setUserInfo(prev => ({
              ...prev,
              [field]: value,
              user: {
                ...prev.user,
                [field]: value
              }
            }))
          }}
          agreed={userInfo.agreed}
        />

      </Grid>
      <Grid
        size={4}
        sx={{
          borderLeft: "1px solid #ccc",
          padding: "20px",
        }}>

        <TicketInfo
          bookingInfo={bookingInfo}
          isAllChecked={isAllChecked}
          handleNext={handleNext}
        />
      </Grid>
    </Grid>
  )
}