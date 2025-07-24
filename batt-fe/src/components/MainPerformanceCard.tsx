import React from "react";
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import AspectRatio from '@mui/joy/AspectRatio';
import type { Performance } from "../types/Performance";

interface OwnProp {
	performanceInfo: Performance;
}

const MainPerformanceCard: React.FC<OwnProp> = ({ performanceInfo }) => {
	const performanceStartDate = new Date(performanceInfo.performanceStartDate);
	const performanceEndDate = new Date(performanceInfo.performanceEndDate);
	const pad = (n: number) => String(n).padStart(2, '0');
	const formattedPerformanceStartDate = `${pad(performanceStartDate.getFullYear())}.${pad(performanceStartDate.getMonth() + 1)}.${pad(performanceStartDate.getDate())}`;
	const formattedperformanceEndDate = `${pad(performanceEndDate.getFullYear())}.${pad(performanceEndDate.getMonth() + 1)}.${pad(performanceEndDate.getDate())}`;


	return (
		<Card
			sx={{
				width: "260px",
				height: "513px",
				m: 0,
				p: 0,
				flexShrink: 0,
				background: "transparent"
			}}
			variant="plain">
			<AspectRatio ratio="3/4">
				<img src={"/src/assets/dummyPoster.png"} alt={performanceInfo.title} />
			</AspectRatio>
			<CardContent
				sx={{
					padding: "10px",
					display: "flex",
				}}
			>
				<div>
					<Typography level="title-lg">
						{performanceInfo.title}
					</Typography>
					<Typography level="body-md">
						{performanceInfo.venueName}
					</Typography>
				</div>
				<Typography level="body-md">
					{formattedPerformanceStartDate}
					{formattedperformanceEndDate !== formattedPerformanceStartDate ? ` - ${formattedperformanceEndDate}` : null}
				</Typography>
			</CardContent>
		</Card>
	);
}

export default MainPerformanceCard