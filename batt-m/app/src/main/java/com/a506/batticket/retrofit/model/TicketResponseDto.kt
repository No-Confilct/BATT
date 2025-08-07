package com.a506.batticket.retrofit.model

import com.a506.batticket.Performance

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
) {
    fun toModel(id: Long): Performance = Performance(
        id = id,
        bookingNumber = bookingNumber,
        seatCount = seatCount,
        showDateTime = performanceDate,
        status = status,
        title = title,
        venue = venueName,
        tickets = seatDetails.map { it.toModel() }
    )
}