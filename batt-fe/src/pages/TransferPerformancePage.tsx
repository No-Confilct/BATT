import { useEffect, useState } from "react";
import TransferPerformanceList from "../components/transferPerformanceList/TransferPerformanceList";
import type { TransferPerformance } from "../types/Performance";
import { Box } from "@mui/joy";
import PaginationComponent from "../components/PaginationComponent";
import SortSelector from "../components/SortSelector";
import apiClent from "../lib/axios";

const pageLimit = 10;
const sortTypeConvert = {
  rating_desc: "POPULAR",
  latest: "LATEST",
  upcoming: "PERFORMANCE_DATE",
  review_count: "REVIEW_COUNT",
} as const;

const TransferPerformancePage = () => {
  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [performances, setPerformances] = useState<TransferPerformance[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStandard, setSelectedStandard] =
    useState<string>("rating_desc");

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const sort =
          sortTypeConvert[selectedStandard as keyof typeof sortTypeConvert];
        const response = await apiClent.get(
          `/api/v1/transfers?sort=${sort}&page=${page - 1}&size=${pageLimit}`,
        );
        setTotalPages(response.data.pageInfo.totalPages);
        setPerformances(response.data.transfers);
      } catch (error) {
        console.error("공연 정보를 불러오는 데 실패했습니다.", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedStandard, page]);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1440px",
        mx: "auto",
        p: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <SortSelector
        setSelectedStandard={setSelectedStandard}
        setPage={setPage}
      />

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
