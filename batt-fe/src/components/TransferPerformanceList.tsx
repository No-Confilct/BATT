import React from "react";
import type { Performance } from "../types/Performance";
import { Box } from "@mui/joy";
import TransferPerformanceItem from "./TransferPerformanceItem";

interface Props {
  performances: Performance[];
}

const TransferPerformanceList: React.FC<Props> = ({performances}) => {
  return (
    <Box
    sx={{
      width: "1152px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 0,
      p: 0,
      mx: 0,
      my: "20px"
    }}
    >
      {performances.map((performance)=>(
        <TransferPerformanceItem key={performance.id} performanceInfo={performance} />
      ))}
    </Box>
  );
};

export default TransferPerformanceList;