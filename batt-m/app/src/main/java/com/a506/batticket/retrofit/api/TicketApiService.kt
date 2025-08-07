package com.a506.batticket.retrofit.api

import com.a506.batticket.retrofit.model.TicketListResponseDto
import com.a506.batticket.retrofit.model.TicketResponseDto
import retrofit2.Call
import retrofit2.http.GET
import retrofit2.http.Path
import retrofit2.http.Query
import java.lang.reflect.Member

interface TicketApiService {
    @GET("/api/v1/bookings")
    fun getTicketList(
        @Query("memberId") memberId: Int,
    ): Call<TicketListResponseDto>

    @GET("/api/v1/bookings")
    fun getTicket(
        @Query("memberId") memberId: Long,
        @Query("bookingId") bookingId: Long
    ): Call<TicketResponseDto>

}

