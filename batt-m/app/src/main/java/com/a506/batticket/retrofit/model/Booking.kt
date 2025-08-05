package com.a506.batticket.retrofit.model

data class Booking(
    val bookingCreatedAt: String,
    val bookingNumber: String,
    val id: Int,
    val seatCount: Int,
    val showDateTime: String,
    val status: String,
    val title: String,
    val venueName: String
)