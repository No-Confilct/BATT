import { useEffect, useState } from "react";
import TransferPerformanceList from "../components/transferPerformanceList/TransferPerformanceList";
import type { TransferPerformance } from "../types/Performance";
import { Box } from "@mui/joy";
import PaginationComponent from "../components/PaginationComponent";
import axios from "axios";

const pageLimit = 10;

const TransferPerformancePage = () => {
  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [performances, setPerformances] = useState<TransferPerformance[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // const response = await axios.get(`http://localhost:8080/api/v1/performances/transfers`);
        const response = await fetch("/data/transfer_performance.json");
        const data = await response.json();
        setTotalPages(data.pageInfo.totalPages);
        setPerformances(data.performances);
      } catch (error) {
        console.error("공연 정보를 불러오는 데 실패했습니다.", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [page]);

  return (
    <Box
      sx={{
        margin: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {isLoading ? (
        <p>loading...</p>
      ) : (
        <TransferPerformanceList performances={performances} />
      )}
      <PaginationComponent
        totalPages={totalPages}
        setPage={setPage}
        currentPage={page}
      />
    </Box>
  );
};

export default TransferPerformancePage;
