import { Box, Typography } from "@mui/joy";
import ResultList from "../components/search/ResultList";
import type { Performance } from "../types/Performance";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const useQuery = () => new URLSearchParams(useLocation().search);

const SearchResultPage = () => {
  const query = useQuery().get("query") || "";

  const [dummyData, setDummyData] = useState<Performance[]>([]);
  const [filteredData, setFilteredDta] = useState<Performance[]>([]);

  useEffect(() => {
    const fetchPerformances = async () => {
      const response = await fetch("/data/rating_desc.json");
      const data = await response.json();
      setDummyData(data.data);
    };
    fetchPerformances();
  }, []);

  useEffect(() => {
    const lower = query.toLowerCase();
    const filteredResult = dummyData.filter((p) =>
      p.title.toLowerCase().includes(lower),
    );
    setFilteredDta(filteredResult);
  }, [dummyData, query]);

  return (
    <Box
      sx={{
        width: "90%",
        maxWidth: "1152px",
        mx: "auto",
        mt: "50px",
        p: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        // alignItems: "flex-start",
      }}
    >
      <Typography
        level="h3"
        sx={{
          borderBottom: "1px solid #c1c1c1ff",
          pb: "20px",
          mb: "20px",
        }}
      >
        "<span style={{ color: "#4A4A8C" }}>{query}</span>" 검색결과
      </Typography>
      <ResultList performances={filteredData} />
    </Box>
  );
};

export default SearchResultPage;
