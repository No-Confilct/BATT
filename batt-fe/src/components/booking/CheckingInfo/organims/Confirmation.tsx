import { Grid } from "@mui/material";
import type { BookingInfo } from "../../../../types/BookingInfo";
import TicketInfo from "../molecules/TicketInfo";
import BookinguserForm from "./BookingUserForm";
import { useState } from "react";
import type { User } from "../../../../types/User";

interface Props {
  user: User;
  bookingInfo: BookingInfo;
  handleNext: () => void;
}

export default function Confirmation({ bookingInfo, handleNext }: Props) {
  console.log(bookingInfo);
  const sampleUser: User = {
    id: 1,
    name: "홍길동",
    birth: "1990-01-01",
    phoneNumber: "",
    email: "aa@naver.com",
    sex: "M",
    providerType: "",
  };
  const [userInfo, setUserInfo] = useState({
    user: sampleUser,
    agreed: false,
  });

  const isAllChecked =
    userInfo.user.name !== "" &&
    userInfo.user.birth !== "" &&
    userInfo.user.phoneNumber !== "" &&
    userInfo.user.email !== "" &&
    userInfo.agreed;
  return (
    <Grid container spacing={1}>
      <Grid
        size={8}
        sx={{
          paddingLeft: "30px",
        }}
      >
        <BookinguserForm
          userInfo={userInfo.user}
          setUserInfo={(field, value) => {
            setUserInfo((prev) => ({
              ...prev,
              [field]: value,
              user: {
                ...prev.user,
                [field]: value,
              },
            }));
          }}
          agreed={userInfo.agreed}
        />
      </Grid>
      <Grid
        size={4}
        sx={{
          borderLeft: "1px solid #ccc",
          padding: "20px",
        }}
      >
        <TicketInfo
          bookingInfo={bookingInfo}
          isAllChecked={isAllChecked}
          handleNext={handleNext}
        />
      </Grid>
    </Grid>
  );
}
