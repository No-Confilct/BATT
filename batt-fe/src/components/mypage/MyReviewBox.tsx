import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styles from "../../styles/MyReviewBox.module.css";
import type { Review } from "../../types/Review";
import type { ReviewPage } from "../../types/ReviewPage";
import { fetchReviews } from "../../lib/api/reviews";

const MyReviewBox: React.FC = () => {
  const [page, setPage] = useState(0);
  const memberId = 1;
  const pageSize = 5;

  const {
    data: reviewData,
    isLoading,
    isError,
    error,
  } = useQuery<ReviewPage, Error>({
    queryKey: ["reviews", memberId, page],
    queryFn: () => fetchReviews({ memberId, page, size: pageSize }),
    placeholderData: (previousData) => previousData,
  });

  const [editingReviewId, setEditingReviewId] = useState<number | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const [editedRating, setEditedRating] = useState(0);

  const handleEditClick = (review: Review) => {
    setEditingReviewId(review.id);
    setEditedContent(review.content);
    setEditedRating(review.rating);
  };

  const handleCancelEdit = () => {
    setEditingReviewId(null);
  };

  const handleSaveEdit = (reviewId: number) => {
    console.log(
      `Saving review ${reviewId} with content: ${editedContent} and rating: ${editedRating}`,
    );
    setEditingReviewId(null);
  };

  const StarRating = ({
    rating,
    setRating,
  }: {
    rating: number;
    setRating?: (newRating: number) => void;
  }) => {
    const totalStars = 5;
    const stars = [];

    for (let i = 1; i <= totalStars; i++) {
      const handleClick = (val: number) => {
        if (setRating) {
          setRating(val);
        }
      };

      if (i * 2 <= rating) {
        stars.push(
          <span
            key={i}
            className={styles.star}
            onClick={() => handleClick(i * 2)}
          >
            ★
          </span>,
        );
      } else if (i * 2 - 1 <= rating) {
        stars.push(
          <span
            key={i}
            className={styles.star}
            onClick={() => handleClick(i * 2 - 1)}
          >
            ★
          </span>,
        );
      } else {
        stars.push(
          <span
            key={i}
            className={styles.starEmpty}
            onClick={() => handleClick(i * 2)}
          >
            ☆
          </span>,
        );
      }
    }
    return <div className={styles.starRating}>{stars}</div>;
  };

  const renderPageNumbers = () => {
    if (!reviewData) return null;
    const pageNumbers = [];
    for (let i = 0; i < reviewData.pageInfo.totalPages; i++) {
      pageNumbers.push(
        <span
          key={i}
          onClick={() => setPage(i)}
          className={page === i ? styles.activePage : ""}
        >
          {i + 1}
        </span>,
      );
    }
    return pageNumbers;
  };

  if (isLoading) return <div>로딩 중...</div>;
  if (isError) return <div>에러: {error.message}</div>;
  if (!reviewData) return <div>리뷰 데이터를 불러올 수 없습니다.</div>; // 데이터가 없을 경우를 대비

  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <p>*수정 후 포인트 회수 될 수 있습니다.</p>
      </div>
      <hr className={styles.divider} />
      {reviewData?.reviews.map((review) => (
        <div key={review.id} className={styles.reviewItem}>
          <div className={styles.reviewHeader}>
            <span className={styles.performanceTitle}>
              {review.performanceTitle}
            </span>
            <div className={styles.reviewMeta}>
              {editingReviewId === review.id ? (
                <StarRating rating={editedRating} setRating={setEditedRating} />
              ) : (
                <StarRating rating={review.rating} />
              )}
              <span className={styles.author}>{review.email}</span>
              <span className={styles.createdAt}>{review.createdAt}</span>
              {editingReviewId === review.id ? (
                <>
                  <button
                    onClick={() => handleSaveEdit(review.id)}
                    className={styles.actionButton}
                  >
                    저장
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className={styles.actionButton}
                  >
                    취소
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleEditClick(review)}
                    className={styles.actionButton}
                  >
                    수정
                  </button>
                </>
              )}
            </div>
          </div>
          {editingReviewId === review.id ? (
            <textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className={styles.reviewContentInput}
            />
          ) : (
            <p className={styles.reviewContent}>{review.content}</p>
          )}
        </div>
      ))}
      <div className={styles.pagination}>
        <span onClick={() => setPage((prev) => Math.max(prev - 1, 0))}>&lt;</span>
        {renderPageNumbers()}
        <span onClick={() => setPage((prev) => Math.min(prev + 1, reviewData.pageInfo.totalPages - 1))}>&gt;</span>
      </div>
    </div>
  );
};

export default MyReviewBox;
