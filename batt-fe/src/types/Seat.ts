export interface Seat {
    seatId: number
    seatNumber: string
    grade: 'VIP' | 'R' | 'S' | 'A' | 'B'
    price: number
}