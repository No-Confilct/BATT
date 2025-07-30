import apiClient from "../axios";
import type { User } from "../../types/User";

export const fetchUserInfo = async (memberId: number): Promise<User> => {
  const { data } = await apiClient.get(`/api/v1/members?memberId=${memberId}`);
  return data;
}; 