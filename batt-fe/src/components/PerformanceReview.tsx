import { useState, useEffect } from "react";
import styles from "../styles/PerformanceReview.module.css";
import ReviewModal from "./ReviewModal";
import Star from "@mui/icons-material/Star";
import StarBorder from "@mui/icons-material/StarBorder";
import StarHalf from "@mui/icons-material/StarHalf";

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
}

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  return (
    <>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} />
      ))}
      {halfStar === 1 && <StarHalf key="half" />}
      {[...Array(emptyStars)].map((_, i) => (
        <StarBorder key={`empty-${i}`} />
      ))}
    </>
  );
};

const PerformanceReview = () => {
  const [allReviews, setAllReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const reviewsPerPage = 20;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/data/reviews.json");
        const data: Review[] = await response.json();
        setAllReviews(data.sort((a, b) => b.id - a.id));
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const totalPages = Math.ceil(allReviews.length / reviewsPerPage);
  const currentReviews = allReviews.slice(
    (currentPage - 1) * reviewsPerPage,
    currentPage * reviewsPerPage,
  );

  const averageRating =
    allReviews.length > 0
      ? (
          allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        ).toFixed(1)
      : "0.0";

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 10;
    const startPage =
      Math.floor((currentPage - 1) / maxPagesToShow) * maxPagesToShow + 1;
    const endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={currentPage === i ? styles.activePage : ""}
        >
          {i}
        </button>,
      );
    }
    return pageNumbers;
  };

  if (isLoading) {
    return <div className={styles.container}>리뷰를 불러오는 중...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.notice}>
        <p className={styles.noticeTitle}>꼭 읽어주세요</p>
        <button
          onClick={() => setIsModalOpen(true)}
          className={styles.noticeButton}
        >
          운영규정 자세히 보기 ▶
        </button>
      </div>
      <p className={styles.noticeContent}>
        게시판 운영 규정에 어긋난다고 판단되는 게시글은 사전 통보없이 블라인드
        처리될 수 있습니다. <br />
        특히 티켓 매매 및 양도의 글은 발견 즉시 임의 삭제되며 전화번호, 이메일
        등의 개인정보는 악용될 우려가 있으므로 게시를 삼가 주시기 바랍니다.{" "}
        <br />
        사전 경고에도 불구하고 불량 게시물을 계속적으로 게재한 게시자의 경우 NOL
        티켓 게시판 작성 권한이 제한됩니다.
      </p>

      <div className={styles.ratingSection}>
        <h3>관람 평점</h3>
        <div className={styles.stars}>
          <StarRating rating={parseFloat(averageRating)} />
        </div>
        <span className={styles.ratingValue}>{averageRating}</span>
        <p>총 {allReviews.length} 개</p>
      </div>

      <hr className={styles.divider} />

      <div className={styles.reviewList}>
        {currentReviews.map((review) => (
          <div key={review.id} className={styles.reviewCard}>
            <div className={styles.reviewCardHeader}>
              <div className={styles.reviewRating}>
                <StarRating rating={review.rating} />
              </div>
              <div className={styles.reviewMeta}>
                <span>{review.author}</span> | <span>예매자</span> |{" "}
                <span>{review.date}</span>
              </div>
            </div>
            <h4 className={styles.reviewTitle}>{review.title}</h4>
            <p className={styles.reviewContent}>{review.content}</p>
            <button className={styles.readMore}>더보기 ▼</button>
          </div>
        ))}
      </div>

      <div className={styles.pagination}>
        <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>
          &lt;&lt;
        </button>
        <button
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
        >
          &lt;
        </button>
        {renderPageNumbers()}
        <button
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
        >
          &gt;
        </button>
        <button
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
        >
          &gt;&gt;
        </button>
      </div>

      {/* 운영규정 모달 */}
      <ReviewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>게시판 운영 규정</h2>
        <p>
          <strong>제1조 (목적)</strong> 본 규정은 BATT 리뷰 게시판의 건전한 이용
          환경 조성을 목적으로 합니다.
        </p>
        <p>
          <strong>제2조 (게시물 제한)</strong> 다음 각 호에 해당하는 게시물은
          사전 통보 없이 삭제 또는 블라인드 처리될 수 있습니다.
        </p>
        <ul>
          <li>타인에 대한 비방, 욕설, 명예훼손을 포함하는 내용</li>
          <li>상업적 광고, 홍보, 스팸성 내용</li>
          <li>티켓 매매, 양도, 교환 등 개인 간 거래를 유도하는 내용</li>
          <li>개인정보(전화번호, 이메일, 주소 등)를 포함하는 내용</li>
          <li>음란물 또는 청소년에게 유해한 내용</li>
          <li>기타 관련 법령 및 사회 통념에 어긋나는 내용</li>
        </ul>
        <p>
          <strong>제3조 (이용자 제재)</strong> 규정을 반복적으로 위반하는
          이용자는 경고 없이 게시판 이용 권한이 영구적으로 제한될 수 있습니다.
        </p>
      </ReviewModal>
    </div>
  );
};

export default PerformanceReview;
