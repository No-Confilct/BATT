import React from "react";
import { Pagination } from "@mui/material";

interface Props {
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
}

const PaginationComponent: React.FC<Props> = ({ totalPages, setPage, currentPage }) => {

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
  }

  return (
    <>
      <Pagination count={totalPages} size="large" page={currentPage} onChange={handleChange} />
    </>
  );
};

export default PaginationComponent;