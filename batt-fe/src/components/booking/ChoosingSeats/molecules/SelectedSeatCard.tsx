import { Card } from "@mui/joy";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function SelectedSeatCard({
  seatId,
  onRemove,
}: {
  seatId: number;
  onRemove: (id: number) => void;
}) {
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
        <h4>VIP석</h4>
        <p>1층 B구역 14열 13번</p>
      </div>
      <h4>
        55,000원
        <IconButton aria-label="delete">
          <DeleteIcon onClick={() => onRemove(seatId)} />
        </IconButton>
      </h4>
    </Card>
  );
}
