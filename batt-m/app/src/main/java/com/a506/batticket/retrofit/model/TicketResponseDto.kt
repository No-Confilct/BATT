package com.a506.batticket.retrofit.model

data class TicketResponseDto(
    val bookingCreatedAt: String,
    val bookingNumber: String,
    val cancellationDeadline: String,
    val memberName: String,
    val paymentMethod: String,
    val performanceDate: String,
    val performanceTime: String,
    val posterImageUrl: String,
    val reviewInfo: ReviewInfo,
    val seatCount: Int,
    val seatDetails: List<SeatDetail>,
    val status: String,
    val title: String,
    val totalAmount: Int,
    val venueName: String
)