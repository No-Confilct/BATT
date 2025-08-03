import axiosInstance from "./axiosInstance"
import type { Seat } from "../types/Seat.ts"
import type { SeatCoordinate } from "../types/SeatCoordinate.ts"
const axios = axiosInstance

interface SeatApiResponse {
    seatId: string
    grade: string
    number: string
    price: number
    status: string
    heldByUserId: string
    x: number
    y: number
}
const resToSeat = (apiRes: SeatApiResponse): SeatCoordinate => {
    return {
        id: apiRes.seatId,
        seat : {
            seatId: apiRes.seatId,
            number: apiRes.number,
            grade: apiRes.grade as 'VIP' | 'R' | 'S' | 'A' | 'B',
            price: apiRes.price
        },
        x: apiRes.x,
        y: apiRes.y,
        status: apiRes.status as 'AVAILABLE' | 'RESERVED'
    }
}

export async function getSeats(scheduleId: number) {
    const res = await axios.get<SeatApiResponse[]>(`/performance-schedules/${scheduleId}/seats`)
    return res.data.map(resToSeat)
}
