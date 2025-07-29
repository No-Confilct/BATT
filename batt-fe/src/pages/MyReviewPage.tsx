import MyReviewBox from "../components/mypage/MyReviewBox";
import styles from "../styles/MyReviewPage.module.css";

const MyReviewPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>리뷰 관리</h1>
      <MyReviewBox />
    </div>
  );
};

export default MyReviewPage;
