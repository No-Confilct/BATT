import { FormControl, FormHelperText, FormLabel, Input } from "@mui/joy";
import InputField from "../atom/InputInfo";
import React from "react";
import { IMaskInput } from "react-imask";

interface Props {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
}
const PhoneMaskAdapter = React.forwardRef<HTMLInputElement, Props>(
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
export default function BookingInfoForm() {
  const [phone, setPhone] = React.useState('010-1234-5678');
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
            value={"김나영"}
            disabled
          />
        </FormControl>
        <FormControl>
          <FormLabel>생년월일</FormLabel>
          <Input
            name="birthday"
            value={"1990-01-01"}
            disabled
          />
        </FormControl>
        <FormControl>
          <FormLabel>전화번호</FormLabel>
          <Input
            name="phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            slotProps={{ input: { component: PhoneMaskAdapter } }}
          />
        </FormControl>
        <FormControl>
          <FormLabel>이메일</FormLabel>
          <Input
            name="email"
            value={"ssafy@ssafy.com"}
          />
        </FormControl>
        <FormHelperText>본인 확인을 위해 정확한 정보를 입력해주세요.</FormHelperText>
        
      </div>
    </div>
  )
}