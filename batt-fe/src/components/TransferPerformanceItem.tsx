import React from "react";
import type { Performance } from "../types/Performance";
import { Box, Typography, Button } from "@mui/joy";

type TransferPerformance = Performance & {
  transferTicketCount: number;
};

interface Props {
  performanceInfo: TransferPerformance;
}

const TransferPerformanceItem: React.FC<Props> = ({ performanceInfo }) => {
  const performanceStartDate = new Date(performanceInfo.performanceStartDate);
  const performanceEndDate = new Date(performanceInfo.performanceEndDate);
  const pad = (n: number) => String(n).padStart(2, '0');
  const formattedPerformanceStartDate = `${pad(performanceStartDate.getFullYear())}.${pad(performanceStartDate.getMonth() + 1)}.${pad(performanceStartDate.getDate())}`;
  const formattedperformanceEndDate = `${pad(performanceEndDate.getFullYear())}.${pad(performanceEndDate.getMonth() + 1)}.${pad(performanceEndDate.getDate())}`;

  return (
    <Box
      sx={{
        width: "100%",
        height: "180px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        p: "20px",
        gap: "50px",
        flexShrink: 0,
        borderBottom: "1px solid #000000ff",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "180px",
          display: "flex",
          flexDirection: "row",
          gap: "50px",
        }}
      >
        <Box
          sx={{
            height: "100%",
            m: 0,
            "& img": {
              width: "100%",
              height: "100%",
              objectFit: "cover", // 비율 유지하며 영역 채움            
            }
          }}>
          <img src={"/src/assets/dummyPoster.png"} alt={performanceInfo.title} />
        </Box>
        <Box
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <Typography level="h3">
            {performanceInfo.title}
          </Typography>
          <Typography level="h4">
            {performanceInfo.venueName}
          </Typography>
          <Typography level="title-lg">
            {formattedPerformanceStartDate}
            {formattedperformanceEndDate !== formattedPerformanceStartDate ? ` - ${formattedperformanceEndDate}` : null}
          </Typography>
        </Box>

      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",

        }}>
        <Button
          sx={{
            width: "200px",
            height: "60px",
            fontSize: "20px",
            bgcolor: "#4A4A8C"
          }}
          variant="solid">
          양도 티켓 <span style={{ color: "#FFC300", margin: "0 4px" }}> {performanceInfo.transferTicketCount} </span>매
        </Button>
      </Box>
    </Box>
  );
};

export default TransferPerformanceItem;