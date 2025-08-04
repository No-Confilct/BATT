import axiosInstance from "./axiosInstance"
import type { SeatCoordinate } from "../types/SeatCoordinate.ts"

const axios = axiosInstance

interface SeatApiResponse {
    seatId: number
    grade: string
    number: string
    price: number
    status: string
    heldByUserId: string
    x: number
    y: number
}
interface SeatHoldApiResponse {
    heldSeatIds: number[]
    failedSeatIds: number[]
    holdExpiresAt: string
}
const resToSeat = (apiRes: SeatApiResponse): SeatCoordinate => {
    return {
        id: apiRes.seatId,
        seat : {
            seatId: apiRes.seatId,
            seatNumber: apiRes.number,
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

export async function holdSeats(scheduleId: number, memberId: number, seats:number[]) {
    try {
        const res = await axios.post<SeatHoldApiResponse>(
            `performance-schedules/${scheduleId}/seats/hold/${memberId}`,
            {seatIds:seats}
        )
        return res.data
    } catch (error) {
        throw error
    } 
}