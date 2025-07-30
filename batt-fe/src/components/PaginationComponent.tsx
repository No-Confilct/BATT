import React from "react";
import { Pagination } from "@mui/material";
import { Box } from "@mui/joy";

interface Props {
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
}

const PaginationComponent: React.FC<Props> = ({
  totalPages,
  setPage,
  currentPage,
}) => {
  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box>
      <Pagination
        count={totalPages}
        size="large"
        page={currentPage}
        onChange={handleChange}
        sx={{
          width: "100%",
          maxWidth: "1152px",
          mx: "auto",
          my: 3,
        }}
      />
    </Box>
  );
};

export default PaginationComponent;
