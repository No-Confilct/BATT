import type { Seat } from "./Seat"

export interface SeatMap {
    id: string
    seat: Seat
    x: number
    y: number
    status: 'AVAILABLE' | 'RESERVED'
}