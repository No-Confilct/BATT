import apiClient from "../axios";
import { useAuthStore } from "../../stores/authStore";

export const KakaoAccessTokenIssue = async () => {
  try {
    const response = await apiClient.post("/api/v1/token/reissue");
    const accessToken = response.headers["authorization"];
    if (!accessToken) {
      console.log("엑세스 토큰이 없습니다.");
      return false;
    }
    useAuthStore.getState().setAccessToken(accessToken);
    console.log("엑세스 토큰 저장 완료");
    return true;
  } catch (error) {
    console.log("카카오 로그인 처리 중 오류 발생:", error);
    return false;
  }
};

export const DeleteToken = async () => {
  useAuthStore.getState().clearAccessToken();
  console.log("엑세스 토큰 삭제");
};
