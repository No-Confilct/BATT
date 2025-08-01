import React from "react";
import type { TransferPerformance } from "../../types/Performance";
import { Box, Typography, Button } from "@mui/joy";

interface Props {
  performanceInfo: TransferPerformance;
}

const TransferPerformanceItem: React.FC<Props> = ({ performanceInfo }) => {
  const performanceStartDate = new Date(performanceInfo.performanceStartDate);
  const performanceEndDate = new Date(performanceInfo.performanceEndDate);
  const pad = (n: number) => String(n).padStart(2, "0");
  const formattedStartDate = `${pad(performanceStartDate.getFullYear())}.${pad(performanceStartDate.getMonth() + 1)}.${pad(performanceStartDate.getDate())}`;
  const formattedEndDate = `${pad(performanceEndDate.getFullYear())}.${pad(performanceEndDate.getMonth() + 1)}.${pad(performanceEndDate.getDate())}`;

  const dateRange =
    formattedStartDate === formattedEndDate
      ? formattedStartDate
      : `${formattedStartDate} - ${formattedEndDate}`;

  return (
    <Box
      sx={{
        width: "100%",
        height: "180px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        p: "10px",
        flexShrink: 0,
        borderBottom: "1px solid #c1c1c1ff",
      }}
    >
      <Box
        sx={{
          height: "100%",
          mr: "10px",
          p: 0,
          "& img": {
            height: "100%",
            borderRadius: "4px",
            objectFit: "cover",
          },
        }}
      >
        <img src={"/assets/poster.png"} alt={performanceInfo.title} />
      </Box>
      <Box
        sx={{
          height: "100%",
          width: "70%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <Typography
          sx={{
            overflow: "hidden",
            whiteSpace: "normal",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            "-webkit-line-clamp": "2",
            "-webkitBoxOrient": "vertical",
            "wordBreak": "break-word",
          }}
          level="h4"
        >
          {performanceInfo.title}
        </Typography>
        <Typography
          sx={{
            // height: "50px",
            overflow: "hidden",
            whiteSpace: "nowrap",
            // whiteSpace: "normal",
            textOverflow: "ellipsis",
            // display: "-webkit-box",
            // "-webkit-line-clamp": "2",
            // "-webkitBoxOrient": "vertical",
            // "wordBreak": "break-word",
          }}
          level="title-md"
        >
          {performanceInfo.venueName}
        </Typography>
        <Typography
          level="body-md"
        >
          {dateRange}
        </Typography>
      </Box>

      {/* 버튼 */}
      <Button
        sx={{
          width: "140px",
          height: "50px",
          fontSize: "17px",
          bgcolor: "#4A4A8C",
        }}
        variant="solid"
      >
        양도 티켓{" "}
        <span style={{ color: "#FFC300", margin: "0 4px" }}>
          {" "}
          {performanceInfo.transferTicketCount}{" "}
        </span>
        매
      </Button>
    </Box>
  );
};

export default TransferPerformanceItem;
