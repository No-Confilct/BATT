import { useEffect, useState } from "react";
import Box from "@mui/joy/Box";
import MainPerformanceList from "../components/mainpage/MainPerformanceList";
import SortSelector from "../components/SortSelector";
import apiClent from "../lib/axios";
import type { Performance } from "../types/Performance";
import PaginationComponent from "../components/PaginationComponent";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { DeleteToken } from "../lib/api/auth";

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
    title: "disney",
    src: "/mainCarousel/disney.gif",
    alt: "메인 배너 디즈니",
  },
  {
    id: 2,
    title: "mammamia",
    src: "/mainCarousel/mammamia.gif",
    alt: "메인 배너 맘마미아",
  },
  {
    id: 3,
    title: "phantom",
    src: "/mainCarousel/phantom.gif",
    alt: "메인 배너 팬텀",
  },
  {
    id: 4,
    title: "summerswag",
    src: "/mainCarousel/summerswag.gif",
    alt: "메인 배너 흠뻑쇼",
  },
  {
    id: 5,
    title: "transferAdv",
    src: "/mainCarousel/advs.png",
    alt: "메인 배너 양도 홍보",
  },
];

const MainPage = () => {
  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [performances, setPerformances] = useState<Performance[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStandard, setSelectedStandard] =
    useState<string>("rating_desc");
  // const [carouselImages, setCarouselImages] = useState<CarouselImage[]>([])
  const pageLimit = 12;
  const [logout, setLogout] = useState<string | null>(localStorage.getItem("logout") || "X");
  const [isLogoutProcessed, setIsLogoutProcessed] = useState(false);

  // 로그아웃 처리를 먼저 수행
  useEffect(() => {
    if (logout === "O") {
      localStorage.removeItem("logout");
      DeleteToken();
      setIsLogoutProcessed(true);
    } else {
      setIsLogoutProcessed(true);
    }
  }, [logout]);

  // 로그아웃 처리가 완료된 후에 공연 목록 불러오기
  useEffect(() => {
    if (!isLogoutProcessed) return; // 로그아웃 처리가 완료될 때까지 대기

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await apiClent.get(
          `/api/v1/performances?sort=${selectedStandard}&page=${page}&limit=${pageLimit}`,
        );
        console.log(
          "공연 목록 불러오기 성공. 길이:",
          response.data.performances.length,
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
  }, [selectedStandard, page, isLogoutProcessed]);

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
        setPage={setPage}
      />
      {isLoading ? (
        <p>loading...</p>
      ) : (
        <MainPerformanceList performances={performances} />
      )}
      <PaginationComponent
        totalPages={totalPages}
        setPage={setPage}
        currentPage={page}
      />
    </Box>
  );
};

export default MainPage;
