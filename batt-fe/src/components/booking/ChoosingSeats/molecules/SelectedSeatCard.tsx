import { Card } from "@mui/joy";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Seat } from "@/types/Seat";

interface Props {
  seat: Seat
  onRemove: (id: string) => void
}

export default function SelectedSeatCard({
  seat,
  onRemove,
} : Props) {
  return (
    <Card
      variant="plain"
      color="neutral"
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        marginBottom: "10px",
        width: "100%",
      }}
    >
      <div>
        <h4>{seat.seatGrade}석</h4>
        <p>{seat.floor}층 B구역 {seat.seatRow}열 {seat.seatNumber}번</p>
      </div>
      <h4>
        {seat.price}원
        <IconButton aria-label="delete">
          <DeleteIcon onClick={() => onRemove(seat.id)} />
        </IconButton>
      </h4>
    </Card>
  );
}
