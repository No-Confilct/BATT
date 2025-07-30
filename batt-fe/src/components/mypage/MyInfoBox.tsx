import styles from "@styles/MyInfoBox.module.css";
import naverIcon from "@/assets/images/naver.png";
import kakaoIcon from "@/assets/images/kakao.png";
import type { User } from "../../types/User";

interface MyInfoBoxProps {
  userInfo: User;
}

const MyInfoBox: React.FC<MyInfoBoxProps> = ({ userInfo }) => {
  const providerDetails = {
    naver: { icon: naverIcon, name: "NAVER" },
    kakao: { icon: kakaoIcon, name: "KAKAO" },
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
          <span className={styles.value}>{userInfo.phoneNumber}</span>

          <span className={styles.label}>생일</span>
          <span className={styles.value}>{userInfo.birth}</span>

          <span className={styles.label}>성별</span>
          <span className={styles.value}>{userInfo.sex}</span>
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
