package com.a506.batticket.data.api

import retrofit2.Call
import retrofit2.http.POST

interface LoginApiService {
    @POST("/api/v1/token/mobile-login")
    fun getJwtToken(): Call<String>
}