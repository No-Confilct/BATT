import React, { useEffect, useState } from "react";
import Box from "@mui/joy/Box";
import MainPerformanceList from "../components/mainpage/MainPerformanceList";
import SortSelector from "../components/SortSelector";
import axios from "axios";
import type { Performance } from "../types/Performance";
import { AspectRatio } from "@mui/joy";
import PaginationComponent from "../components/PaginationComponent";

const pageLimit: number = 12;

const MainPage = () => {
	const [totalPages, setTotalPages] = useState<number>(1);
	const [page, setPage] = useState<number>(1);
	const [performances, setPerformances] = useState<Performance[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [selectedStandard, setSelectedStandard] = useState<string>("rating_desc")

	useEffect(() => {
		const fetchData = async () => {
			try {
				// const response = await axios.get(`/api/performances/${selectedStandard}?page=1&limit=${pageLimit}`);				
				const response = await fetch(`/data/${selectedStandard}.json`);
				const data = await response.json();
				setTotalPages(data.pageInfo.totalPages);
				setPerformances(data.data);
			} catch (error) {
				console.error("공연 정보를 불러오는 데 실패했습니다.", error);
			} finally {
				setIsLoading(false);
			};
		};
		fetchData();
	}, [selectedStandard, page]);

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
				>
					<img
						src="/src/assets/advs.png"
						alt="default image"
					/>
				</AspectRatio>

			</Box>

			<SortSelector setSelectedStandard={setSelectedStandard} setPage={setPage} />
			{isLoading ? <p>loading...</p> : <MainPerformanceList performances={performances} />}
			<PaginationComponent totalPages={totalPages} setPage={setPage} currentPage={page} />
		</Box>
	)
}

export default MainPage;