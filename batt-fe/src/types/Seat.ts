export interface Seat {
    seatId: string
    number: string
    grade: 'VIP' | 'R' | 'S' | 'A' | 'B'
    price: number
}