import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { KakaoAccessTokenIssue } from "../lib/api/auth";

const LoginRedirectPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKakaoLogin = async () => {
      const success = await KakaoAccessTokenIssue();
      if (success) {
        navigate("/");
      } else {
        alert("로그인 중 문제가 발생했습니다. 다시 시도해 주세요.");
        navigate("/login");
      }
    };
    handleKakaoLogin();
  }, []);
  return <div>로그인 처리 중...</div>;
};

export default LoginRedirectPage;
