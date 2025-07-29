import { Button } from "@mui/joy";
import { useLocation, useNavigate } from "react-router-dom";

interface Props {
    isAble: boolean
    text: string
    nextStep: string
}

export default function NextButton({ isAble, text, nextStep }: Props) {
    const navigate = useNavigate()
    const location = useLocation()
    const handleNext = () => {
      navigate(`${location.pathname}?step=${nextStep}`)
    }

    return (
        <Button
            fullWidth
            // sx={{
            //     width: "100%",
            //     fontWeight: "bold",
            // }}
            disabled={!isAble}
            variant="solid"
            onClick={handleNext}
        >
            {text}
        </Button>
    )
}