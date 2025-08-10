import type { TransferPerformance } from "../../types/Performance";
import { Box, Typography } from "@mui/joy";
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
        justifyContent: "center",
        p: 0,
        my: "20px",
      }}
    >
      {performances.length === 0 ? (
        <Typography level={"body-lg"}>공연 정보가 없습니다.</Typography>
      ) : (
        <Box
          sx={{
            width: "100%",
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 0,
            p: 0,
          }}
        >
          {performances.map((performance) => (
            <TransferPerformanceItem
              key={performance.performanceId}
              performanceInfo={performance}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default TransferPerformanceList;
