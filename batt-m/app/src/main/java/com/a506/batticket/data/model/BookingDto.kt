package com.a506.batticket.data.model

import com.a506.batticket.domain.model.Booking

data class BookingDto(
    val bookingNumber: String,
    val bookingId: Long,
    val seatCount: Int,
    val showDateTime: String,
    val status: String,
    val title: String,
    val venueName: String
) {
    fun toModel() : Booking {
        return Booking(
            bookingNumber = bookingNumber,
            bookingId,
            seatCount,
            showDateTime,
            status,
            title,
            venueName
        )
    }
}
