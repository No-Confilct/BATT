import MyCoinBox from "../components/mypage/MyCoinBox";
import styles from "../styles/CoinPage.module.css";

const CoinPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>코인 내역</h1>
      <MyCoinBox />
    </div>
  );
};

export default CoinPage;
