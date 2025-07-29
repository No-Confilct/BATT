import styles from "../styles/MyInfoBox.module.css";
import naverIcon from "../assets/images/naver.png";
import kakaoIcon from "../assets/images/kakao.png";

const userInfo = {
  name: "김주혜",
  email: "epnjh0807@kakao.com",
  contact: "010-1234-5678",
  birthday: "2000.01.01",
  gender: "여성",
  provider: "kakao",
};

const MyInfoBox = () => {
  const providerDetails = {
    naver: { icon: naverIcon, name: "Naver" },
    kakao: { icon: kakaoIcon, name: "Kakao" },
  };

  const currentProvider =
    providerDetails[userInfo.provider as keyof typeof providerDetails] ||
    providerDetails.naver;

  return (
    <div className={styles.box}>
      <div className={styles.detailsSection}>
        <div className={styles.infoGrid}>
          <span className={styles.label}>이름</span>
          <span className={styles.value}>{userInfo.name}</span>

          <span className={styles.label}>이메일</span>
          <span className={styles.value}>
            <img
              src={currentProvider.icon}
              alt={currentProvider.name}
              className={styles.providerIcon}
            />
            {userInfo.email}
          </span>

          <span className={styles.label}>연락처</span>
          <span className={styles.value}>{userInfo.contact}</span>

          <span className={styles.label}>생일</span>
          <span className={styles.value}>{userInfo.birthday}</span>

          <span className={styles.label}>성별</span>
          <span className={styles.value}>{userInfo.gender}</span>
        </div>
        <div className={styles.actions}>
          <button className={styles.verifyButton}>본인인증 하기</button>
          <a href="/withdraw" className={styles.withdrawLink}>
            BATT 탈퇴
          </a>
        </div>
      </div>
    </div>
  );
};

export default MyInfoBox;
