import type {Seat} from "./Seat"

export interface SeatCoordinate {
    id: string
    seat: Seat
    x: number
    y: number
    status: 'AVAILABLE' | 'RESERVED'
}