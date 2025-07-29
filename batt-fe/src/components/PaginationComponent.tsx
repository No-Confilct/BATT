import React from "react";
import { Pagination } from "@mui/material";

interface Props {
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
}

const PaginationComponent: React.FC<Props> = ({ totalPages, setPage, currentPage }) => {

  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
      <Pagination
        count={totalPages}
        size="large"
        page={currentPage}
        onChange={handleChange}
        sx={{
          display: "flex",
          my: 3
        }}
      />
  );
};

export default PaginationComponent;