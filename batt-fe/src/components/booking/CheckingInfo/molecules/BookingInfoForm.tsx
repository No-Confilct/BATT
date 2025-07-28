import { FormControl, FormHelperText, FormLabel, Input } from "@mui/joy";
import React from "react";
import { IMaskInput } from "react-imask";
import type { User } from "../../../../types/User";

interface UserProps {
  userInfo: User
  setUserInfo: (field: keyof User, value: string) => void

}

// interface Props {
//   name: string
//   onChange: (event: { target: { name: string; value: string } }) => void;
// }

const PhoneMaskAdapter = React.forwardRef<HTMLInputElement, {
  name: string
  onChange: (event: { target: { name: string; value: string } }) => void
}>(
  function PhoneMaskAdapter(props, ref) {
    const { onChange, ...other } = props;
    return (
      <IMaskInput
        {...other}
        mask="000-0000-0000"
        definitions={{
          '0': /[0-9]/,
        }}
        inputRef={ref}
        onAccept={(value: any) => onChange({ target: { name: props.name, value } })}
        overwrite
      />
    );
  },
);
export default function BookingInfoForm({
  userInfo,
  setUserInfo,
} : UserProps) {
  return (
    <div
      style={{
        padding: "20px 10px",
        borderBottom: "solid 1px #ccc"
      }}
    >
      <h3>예매자 정보</h3>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",

        }}
      >
        <FormControl>
          <FormLabel>이름</FormLabel>
          <Input
            name="name"
            value={userInfo.name}
            disabled
          />
        </FormControl>
        <FormControl>
          <FormLabel>생년월일</FormLabel>
          <Input
            name="birthday"
            value={userInfo.birthday}
            disabled
          />
        </FormControl>
        <FormControl>
          <FormLabel>전화번호</FormLabel>
          <Input
            name="phone"
            value={userInfo.phone}
            onChange={(event) => setUserInfo("phone", event.target.value)}
            slotProps={{
              input: {
                component: PhoneMaskAdapter,
              }
            }}
          />
        </FormControl>
        <FormControl>
          <FormLabel>이메일</FormLabel>
          <Input
            name="email"
            value={userInfo.email}
            onChange={(event: any) => setUserInfo("email", event.target.value)}
          />
        </FormControl>
        <FormHelperText>본인 확인을 위해 정확한 정보를 입력해주세요.</FormHelperText>

      </div>
    </div>
  )
}