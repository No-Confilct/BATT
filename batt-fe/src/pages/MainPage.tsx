import { useEffect, useState } from "react";
import Box from "@mui/joy/Box";
import MainPerformanceList from "../components/mainpage/MainPerformanceList";
import SortSelector from "../components/SortSelector";
import apiClent from "../lib/axios";
import type { Performance } from "../types/Performance";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { DeleteToken } from "../lib/api/auth";
import { Pagination } from "@mui/material";
import { useSearchParams } from "react-router-dom";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
};

type imageInfo = {
  id: number;
  title: string;
  src: string;
  alt: string;
};

const images: imageInfo[] = [
  {
    id: 1,
    title: "transferAdv",
    src: "/mainCarousel/transferAdv.png",
    alt: "메인 배너 양도 홍보",
  },
  {
    id: 2,
    title: "mobileTicketAdv",
    src: "/mainCarousel/mobileAdv.png",
    alt: "모바일 티켓 홍보",
  },
  {
    id: 3,
    title: "pointAdv",
    src: "/mainCarousel/pointAdv.png",
    alt: "바티 포인트 홍보",
  },
];

const pageLimit = 12;

const MainPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(
    parseInt(searchParams.get("page") || "1", 10),
  );

  const [performances, setPerformances] = useState<Performance[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStandard, setSelectedStandard] = useState<string>(
    searchParams.get("sort") || "rating_desc",
  );

  const [logout, setLogout] = useState<string | null>(
    localStorage.getItem("logout") || "X",
  );
  const [isLogoutProcessed, setIsLogoutProcessed] = useState(false);

  // 로그아웃 처리를 먼저 수행
  useEffect(() => {
    if (logout === "O") {
      setLogout("X");
      DeleteToken();
      setIsLogoutProcessed(true);
    } else {
      setIsLogoutProcessed(true);
    }
  }, [logout]);

  // 로그아웃 처리가 완료된 후에 공연 목록 불러오기
  useEffect(() => {
    if (!isLogoutProcessed) return; // 로그아웃 처리가 완료될 때까지 대기

    const currentPage = parseInt(searchParams.get("page") || "1", 10);
    setPage(currentPage);

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await apiClent.get(
          `/api/v1/performances?sort=${selectedStandard}&page=${page}&limit=${pageLimit}`,
        );
        setTotalPages(response.data.pageInfo.totalPages);
        setPerformances(response.data.performances);
      } catch (error) {
        console.log("공연 정보를 불러오는 데 실패했습니다.", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [searchParams, isLogoutProcessed]);

  useEffect(() => {
    searchParams.set("sort", selectedStandard);
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  }, [selectedStandard]);

  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    searchParams.set("page", value.toString());
    setSearchParams(searchParams);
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
        overflowX: "hidden",
      }}
    >
      <Box
        className="slider-container"
        sx={{
          width: "100%",
          maxWidth: "1440px",
          mx: "auto",
          p: 0,
          mb: "20px",
          position: "relative",
        }}
      >
        <Slider {...settings}>
          {images.map((image) => (
            <Box key={image.id}>
              <img width="100%" src={image.src} alt={image.alt} />
            </Box>
          ))}
        </Slider>
      </Box>
      <SortSelector
        setSelectedStandard={setSelectedStandard}
        currentSelected={selectedStandard}
      />
      {isLoading ? (
        <p>공연 목록을 불러오는 중입니다</p>
      ) : (
        <MainPerformanceList performances={performances} />
      )}
      <Pagination count={totalPages} page={page} onChange={handleChange} />
    </Box>
  );
};

export default MainPage;
