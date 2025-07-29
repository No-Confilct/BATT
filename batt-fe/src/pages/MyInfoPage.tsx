import MyInfoBox from "../components/mypage/MyInfoBox";
import styles from "../styles/MyInfoPage.module.css";

const MyInfoPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>개인정보 관리</h1>
      <MyInfoBox />
    </div>
  );
};

export default MyInfoPage;
