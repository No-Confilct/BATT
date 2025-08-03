import React from "react";
import type { TransferPerformance } from "../../types/Performance";
import { Box } from "@mui/joy";
import TransferPerformanceItem from "./TransferPerformanceItem";

interface Props {
  performances: TransferPerformance[];
}

const TransferPerformanceList = ({ performances }: Props) => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1152px",
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 0,
        p: 0,
        my: "20px",
      }}
    >
      {performances.map((performance) => (
        <TransferPerformanceItem
          key={performance.id}
          performanceInfo={performance}
        />
      ))}
    </Box>
  );
};

export default TransferPerformanceList;
