package com.a506.batticket.retrofit.model

data class TicketListResponseDto(
    val bookings: List<Booking>,
    val pageInfo: PageInfo
)