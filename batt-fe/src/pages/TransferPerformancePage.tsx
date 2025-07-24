import { useEffect, useState } from "react";
import TransferPerformanceList from "../components/TransferPerformanceList";
import type { Performance } from "../types/Performance";
import { Box } from "@mui/joy";
import { Pagination } from "@mui/material";


const TransferPerformancePage = () => {
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [performances, setPerformances] = useState<Performance[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const response = await axios.get(`/api/v1/performances/transfers`);				
        const response = await fetch(`/data/transfer_performance.json`);
        const data = await response.json();
        setTotalPages(data.pageInfo.totalPages);
        setCurrentPage(data.pageInfo.currentPage);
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
      <Pagination count={totalPages} size="large" defaultPage={currentPage}>

      </Pagination>

    </Box>
  );
};

export default TransferPerformancePage;