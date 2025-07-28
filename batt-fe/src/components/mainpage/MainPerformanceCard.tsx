import React from "react";
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import AspectRatio from '@mui/joy/AspectRatio';
import type { Performance } from "../../types/Performance";
import Box from "@mui/joy/Box";
import style from "../../styles/descriptionArea.module.css"

interface OwnProp {
	performanceInfo: Performance;
}

const MainPerformanceCard: React.FC<OwnProp> = ({ performanceInfo }) => {
	const performanceStartDate = new Date(performanceInfo.performanceStartDate);
	const performanceEndDate = new Date(performanceInfo.performanceEndDate);
	const bookingOpenDate = new Date(performanceInfo.bookingOpenDate);
	const pad = (n: number) => String(n).padStart(2, '0');
	const formattedPerformanceStartDate = `${pad(performanceStartDate.getFullYear())}.${pad(performanceStartDate.getMonth() + 1)}.${pad(performanceStartDate.getDate())}`;
	const formattedperformanceEndDate = `${pad(performanceEndDate.getFullYear())}.${pad(performanceEndDate.getMonth() + 1)}.${pad(performanceEndDate.getDate())}`;
	const formattedBookingOpenDate = `${pad(bookingOpenDate.getFullYear())}.${pad(bookingOpenDate.getMonth() + 1)}.${pad(bookingOpenDate.getDate())} ${pad(bookingOpenDate.getHours())}:${pad(bookingOpenDate.getMinutes())}`;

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
				{performanceInfo.status === "SCHEDULE" && (
					<Box
						sx={{
							position: "absolute",
							top: 0,
							left: 0,
							width: "100%",
							height: "100%",
							bgcolor: "rgba(0,0,0,0.4)", // 반투명 검은색
							pointerEvents: "none", // 클릭 등 이벤트 방지
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<Typography
							sx={{
								color: "white",
								position: "absolute",
								fontSize: "1.5rem",
								fontWeight: "bold",
							}}>
							{formattedBookingOpenDate}
							<br />
							오픈예정
						</Typography>
					</Box>

				)}

			</AspectRatio>
			<CardContent
				sx={{
					width: "260px",
					// padding: "10px",
					// display: "flex",
					gap: "10px"
					// height: "100%",
					// display: "flex",
					// flexDirection: "column",
					// // justifyContent: "center",
					// gap: "10px",

				}}
			>
				<div>
					<Typography
						className={style.textEllipsis}
						level="title-lg">
						{performanceInfo.title}
					</Typography>
				</div>
				<div>
					<Typography
						className={style.textEllipsis}
						level="body-md">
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