import { useEffect, useState } from "react";
import Box from "@mui/joy/Box";
import MainPerformanceList from "../components/mainpage/MainPerformanceList";
import SortSelector from "../components/SortSelector";
import type { Performance } from "../types/Performance";
import PaginationComponent from "../components/PaginationComponent";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axiosInstance from "../api/axiosInstance";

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
  const axios = axiosInstance;
  const [totalPages, setTotalPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [performances, setPerformances] = useState<Performance[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStandard, setSelectedStandard] =
    useState<string>("rating_desc");
  // const [carouselImages, setCarouselImages] = useState<CarouselImage[]>([])
  const pageLimit = 12;
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          `/performances?sort=${selectedStandard}&page=${page}&limit=${pageLimit}`,
        );
        // const response = await fetch("/data/rating_desc.json");
        // const data = await response.json();
        setTotalPages(response.data.pageInfo.totalPages);
        setPerformances(response.data.performances);
        // setTotalPages(data.pageInfo.totalPages);
        // setPerformances(data.data);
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
