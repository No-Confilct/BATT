package com.a506.batticket.retrofit.model

data class SeatDetail(
    val grade: String,
    val number: String,
    val price: Int
) {
    fun toModel() : TicketModel = TicketModel(
        reservationNumber = number,
        seat = number,
        price = "${price}원"
    )
}