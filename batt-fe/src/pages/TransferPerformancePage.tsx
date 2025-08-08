import { useEffect, useState } from "react";
import TransferPerformanceList from "../components/transferPerformanceList/TransferPerformanceList";
import type { TransferPerformance } from "../types/Performance";
import { Box } from "@mui/joy";
import SortSelector from "../components/SortSelector";
import apiClent from "../lib/axios";
import { useSearchParams } from "react-router-dom";
import { Pagination } from "@mui/material";

const pageLimit = 10;

const sortTypeConvert = {
  rating_desc: "POPULAR",
  latest: "LATEST",
  upcoming: "PERFORMANCE_DATE",
  review_count: "REVIEW_COUNT",
} as const;

const TransferPerformancePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(
    parseInt(searchParams.get("page") || "1"),
  );
  const [sortType, setSortType] = useState<string>(
    searchParams.get("sort") || "rating_desc",
  );
  const [performances, setPerformances] = useState<TransferPerformance[]>([]);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const currentPage = parseInt(searchParams.get("page") || "1");
    setPage(currentPage);

    console.log(page)
    console.log(sortType)

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const sort = sortTypeConvert[sortType as keyof typeof sortTypeConvert];
        const response = await apiClent.get(
          `/api/v1/transfers?sort=${sort}&page=${currentPage - 1}&size=${pageLimit}`,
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
  }, [searchParams]);

  useEffect(() => {
    searchParams.set("sort", sortType);
    searchParams.delete("page");
    setSearchParams(searchParams);
  }, [sortType]);

  useEffect(() => { 
    searchParams.set("page", page.toString());
    setSearchParams(searchParams);
  }, [page]);

  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    // searchParams.set("page", value.toString());
    setPage(value);
    // setSearchParams(searchParams);
  };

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
      <SortSelector setSortType={setSortType} currentSort={sortType} />

      {isLoading && performances.length !== 0 ? (
        <p>공연 목록을 불러오는 중입니다</p>
      ) : (
        <TransferPerformanceList performances={performances} />
      )}
      <Pagination count={totalPages} page={page} onChange={handleChange} />
    </Box>
  );
};

export default TransferPerformancePage;
