package com.a506.batticket.retrofit.model

data class PageInfo(
    val currentPage: Int,
    val pageSize: Int,
    val totalElements: Int,
    val totalPages: Int
)