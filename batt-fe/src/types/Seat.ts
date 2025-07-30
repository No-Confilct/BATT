export interface Seat {
    id: string
    seatNumber: string
    seatGrade: 'VIP' | 'R' | 'S' | 'A' | 'B'
    price: number
}