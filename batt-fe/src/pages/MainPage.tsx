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
import { useAuthStore } from "../stores/authStore";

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
  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [performances, setPerformances] = useState<Performance[]>([]);
  const { clearAccessToken } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStandard, setSelectedStandard] =
    useState<string>("rating_desc");

  useEffect(() => {
    const logout = localStorage.getItem("logout");
    if (logout === "O") {
      localStorage.removeItem("logout");
      clearAccessToken();
    }

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await apiClent.get(
          `/api/v1/performances?sort=${selectedStandard}&page=${page - 1}&limit=${pageLimit}`,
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
  }, [selectedStandard, page]);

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
