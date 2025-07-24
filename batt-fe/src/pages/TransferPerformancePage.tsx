import { useEffect, useState } from "react";
import TransferPerformanceList from "../components/TransferPerformanceList";
import type { Performance } from "../types/Performance";
import { Box } from "@mui/joy";

const TransferPerformancePage = () => {
  const [performances, setPerformances] = useState<Performance[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const response = await axios.get(`/api/v1/performances/transfers`);				
        const response = await fetch(`/data/transfer_performance.json`);
        const data = await response.json();
        setPerformances(data.performances);
      } catch (error) {
        console.error("공연 정보를 불러오는 데 실패했습니다.", error);
      } finally {
        setIsLoading(false);
      };
    };
    fetchData();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box>
      </Box>
      {isLoading ? <p>loading...</p> : <TransferPerformanceList performances={performances} />}
    </Box>
  );
};

export default TransferPerformancePage;