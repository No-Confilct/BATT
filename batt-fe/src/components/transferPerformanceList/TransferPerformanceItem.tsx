import React from "react";
import type { TransferPerformance } from "../../types/Performance";
import { Box, Typography, Button } from "@mui/joy";
import style from "../../styles/descriptionArea.module.css";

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
        justifyContent: "center",
        alignItems: "center",
        p: "20px",
        gap: "50px",
        flexShrink: 0,
        borderBottom: "1px solid #c1c1c1ff",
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
            height: "180px",
            m: 0,
            display: "flex",
            alignItems: "center",
            "& img": {
              borderRadius: "4px",
              height: "150px",
              objectFit: "cover",
            },
          }}
        >
          <img
            src={performanceInfo.posterImageUrl}
            alt={performanceInfo.title}
          />
        </Box>
        <Box
          sx={{
            height: "100%",
            width: "730px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <Typography className={style.textEllipsis} level="h3">
            {performanceInfo.title}
          </Typography>
          <Typography className={style.textEllipsis} level="title-lg">
            {performanceInfo.venueName}
          </Typography>
          <Typography level="body-lg">{dateRange}</Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Button
          sx={{
            width: "190px",
            height: "55px",
            fontSize: "20px",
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
    </Box>
  );
};

export default TransferPerformanceItem;
