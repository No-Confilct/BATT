import axiosInstance from "./axiosInstance"

const axios = axiosInstance

export function getSeats(scheduleId: number) {
    return axios.get<string>(`/api/v1/performance-schedules/${scheduleId}/seats`)
}
