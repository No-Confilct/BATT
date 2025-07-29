import type { Seat } from "./Seat"

export interface BookingInfo {
    performance: string
    date: string
    time: string
    theater: string
    seats: Seat[]
    price: number
}