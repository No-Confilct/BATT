export interface Seat {
    id: string
    floor: number
    row: string
    column: number
    seatClass: 'VIP' | 'R' | 'S' | 'A' | 'B'
    price: number
    x: number
    y: number
    disabled: boolean
}