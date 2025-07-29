export interface Seat {
    id: string
    floor: number
    seatRow: string
    seatNumber: number
    seatGrade: 'VIP' | 'R' | 'S' | 'A' | 'B'
    price: number
    x: number
    y: number
    status: 'AVAILABLE' | 'RESERVED'
}