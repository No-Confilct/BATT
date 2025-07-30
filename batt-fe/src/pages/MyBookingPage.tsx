import MyBookingBox from "../components/mypage/MyBookingBox";
import styles from "../../styles/MyBookingPage.module.css";

const MyBookingPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>예매 내역</h1>
      <MyBookingBox />
    </div>
  );
};

export default MyBookingPage;
