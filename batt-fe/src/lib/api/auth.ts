import apiClient from "../axios";
import { useAuthStore } from "../../stores/authStore";
import { useNavigate } from "react-router-dom";

export const AccessTokenIssue = async () => {
  try {
    const response = await apiClient.post("/api/v1/token/reissue");
    const accessToken = response.headers["authorization"];
    if (!accessToken) {
      console.log("엑세스 토큰이 없습니다.");
      return false;
    }
    useAuthStore.getState().setAccessToken(accessToken);
    console.log("엑세스 토큰 저장 완료");
    useAuthStore.getState().setMemberId(response.data.memberId);
    useAuthStore.getState().setCoin(response.data.coinBalance);
    return true;
  } catch (error) {
    console.log("로그인 처리 중 오류 발생:", error);
    return false;
  }
};

export const DeleteToken = async () => {
  const response = await apiClient.post("/api/v1/members/logout");
  const navigate = useNavigate();
  if (response.status === 200) {
    useAuthStore.getState().clearAccessToken();
    console.log("엑세스 토큰 삭제");
    navigate("/");
  }
};
