import React, { useEffect, useState } from "react";
import Box from "@mui/joy/Box";
import MainPerformanceList from "../components/MainPerformanceList";
import SortSelector from "../components/SortSelector";
import axios from "axios";
import type { Performance } from "../types/Performance";
import { AspectRatio } from "@mui/joy";
import { Pagination } from "@mui/material";

const MainPage = () => {
	const [totalPages, setTotalPages] = useState<number>(1);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [performances, setPerformances] = useState<Performance[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [selectedStandard, setSelectedStandard] = useState<string>("rating_desc")

	useEffect(() => {
		const fetchData = async () => {
			try {
				// status=OPEN or status=SCHEDULE인 공연을 {page}의 limit=12개.
				// const response = await axios.get(`/api/performances/${selectedStandard}?page=${page}&limit=12`);				
				const response = await fetch(`/data/${selectedStandard}.json`);
				const data = await response.json();
				setTotalPages(data.pageInfo.totalPages);
				setCurrentPage(data.pageInfo.currentPage);
				setPerformances(data.data);
			} catch (error) {
				console.error("공연 정보를 불러오는 데 실패했습니다.", error);
			} finally {
				setIsLoading(false);
			};
		};
		fetchData();
	}, [selectedStandard]);

	return (
		<Box
			sx={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
			}}
		>
			<Box>
			<AspectRatio
				sx={{ 
					width: "1440px",
					mb: "30px"
				}}
				maxHeight="468px"
				// objectFit="contain"
				>
				<img
					src="/src/assets/advs.png"
					alt="default image"
				/>
			</AspectRatio>

			</Box>

			<SortSelector onSelectChange={setSelectedStandard} />
			{isLoading ? <p>loading...</p> : <MainPerformanceList performances={performances} />}
				<Pagination count={totalPages} size="large" defaultPage={currentPage}>
					
				</Pagination>
		</Box>
	)
}

export default MainPage;