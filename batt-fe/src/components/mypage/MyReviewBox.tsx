import React, { useState, useEffect } from "react";
import styles from "../styles/MyReviewBox.module.css";

interface Review {
  id: number;
  performanceTitle: string;
  author: string;
  rating: number;
  content: string;
  createdAt: string;
}

const ITEMS_PER_PAGE = 5;

const MyReviewBox: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [editingReviewId, setEditingReviewId] = useState<number | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const [editedRating, setEditedRating] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("/data/myReviews.json");
        if (!response.ok) {
          throw new Error("리뷰 데이터를 불러오는데 실패했습니다.");
        }
        const data = await response.json();
        setReviews(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchReviews();
  }, []);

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
    setReviews(
      reviews.map((review) =>
        review.id === reviewId
          ? { ...review, content: editedContent, rating: editedRating }
          : review,
      ),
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

  const totalPages = Math.ceil(reviews.length / ITEMS_PER_PAGE);
  const currentReviews = reviews.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(
        <span
          key={i}
          onClick={() => handlePageChange(i)}
          className={currentPage === i ? styles.activePage : ""}
        >
          {i}
        </span>,
      );
    }
    return pageNumbers;
  };

  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <p>*수정 후 포인트 회수 될 수 있습니다.</p>
      </div>
      <hr className={styles.divider} />
      {currentReviews.map((review) => (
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
              <span className={styles.author}>{review.author}</span>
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
        <span onClick={() => handlePageChange(currentPage - 1)}>&lt;</span>
        {renderPageNumbers()}
        <span onClick={() => handlePageChange(currentPage + 1)}>&gt;</span>
      </div>
    </div>
  );
};

export default MyReviewBox;
