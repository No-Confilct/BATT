import { FormControl, FormLabel, Input } from "@mui/joy";
import InputField from "../atom/InputInfo";

export default function BookingInfoForm() {
    return (
        <div
            style={{
                padding: "20px"
            }}
        >
            <h2>예매자 정보</h2>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    marginTop: "20px"
                }}
            >
                <FormControl>
                    <FormLabel>이름</FormLabel>
                    <Input name="name" />
                </FormControl>
                <FormControl>
                    <FormLabel>생년월일</FormLabel>
                    <Input name="birthday" />
                </FormControl>
                <FormControl>
                    <FormLabel>전화번호</FormLabel>
                    <Input name="phone" />
                </FormControl>
                <FormControl>
                    <FormLabel>이메일</FormLabel>
                    <Input name="email" />
                </FormControl>
            </div>
        </div>
    )
}