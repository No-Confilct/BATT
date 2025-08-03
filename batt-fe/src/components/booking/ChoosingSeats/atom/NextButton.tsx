import { Button } from "@mui/joy";

interface Props {
    isAble: boolean
    text: string
}
export default function NextButton({ isAble, text }: Props) {
    return (
        <Button
            fullWidth
            // sx={{
            //     width: "100%",
            //     fontWeight: "bold",
            // }}
            disabled={!isAble}
            variant="solid"
        >
            {text}
        </Button>
    )
}