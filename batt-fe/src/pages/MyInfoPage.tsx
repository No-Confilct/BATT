import { useQuery } from "@tanstack/react-query";
import MyInfoBox from "../components/mypage/MyInfoBox";
import styles from "../styles/MyInfoPage.module.css";
import type { User } from "../types/User";
import { fetchUserInfo } from "../lib/api/members";

const MyInfoPage = () => {
  const memberId = 1;

  const {
    data: userInfo,
    isLoading,
    isError,
    error,
  } = useQuery<User, Error>({
    queryKey: ["userInfo", memberId],
    queryFn: () => fetchUserInfo(memberId),
  });

  if (isLoading) {
    return <div className={styles.container}>로딩 중...</div>;
  }

  if (isError) {
    return <div className={styles.container}>에러: {error?.message}</div>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>개인정보 관리</h1>
      {userInfo && <MyInfoBox userInfo={userInfo} />}
    </div>
  );
};

export default MyInfoPage;
