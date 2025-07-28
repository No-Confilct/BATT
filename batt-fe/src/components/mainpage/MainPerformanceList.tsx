import { Box } from "@mui/joy";
import React from "react";
import MainPerformanceCard from "./MainPerformanceCard";
import type { Performance } from "../../types/Performance";

interface OwnProp {
  performances: Performance[];
}

const MainPerformanceList:React.FC<OwnProp> = ({performances}) => {

  return (
    <Box
      sx={{
        width: "1152px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        flexWrap: 'wrap',
        gap: "37.3px",
        p: 0,
        mx: 0,
        my: "20px",
      }}
    >
      {performances.map((performance) => (
        <MainPerformanceCard key={performance.id} performanceInfo={performance} />
      ))}
    </Box>
  );
};

export default MainPerformanceList;