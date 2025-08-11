import { Box } from "@mui/material";
import { Button } from "@mui/joy";

interface Props {
  title: string;
  venue: string;
  posterUrl?: string;
}
export default function Header({ title, venue, posterUrl }: Props) {
  return (
    <Box
      sx={{
        position: "relative",
        boxSizing: "border-box",
        width: "100%",
        height: "100px",
        margin: 0,
      }}
    >
      <Box
        component="img"
        src={posterUrl}
        alt="뮤지컬 포스터"
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          top: 0,
          left: 0,
          right: 0,
          objectFit: "cover",
          filter: "blur(10px)",
          zIndex: 1,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 2,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
          bottom: 0,
          left: 0,
          padding: "0 30px",
          width: "100%",
          color: "white",
          textAlign: "center",
          zIndex: 3,
        }}
      >
        <h1>{title}</h1>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-end",
            gap: "10px",
          }}
        >
          <p>
            2025.07.21 14:30 <br />
            {venue}
          </p>
          {/* <Button
            color="warning"
            disabled={false}
            onClick={function () {}}
            size="sm"
            variant="soft"
            style={{ marginBottom: "20px" }}
          >
            일정변경
          </Button> */}
        </div>
      </Box>
    </Box>
  );
}
