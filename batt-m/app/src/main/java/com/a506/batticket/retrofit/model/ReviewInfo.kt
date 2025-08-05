package com.a506.batticket.retrofit.model

data class ReviewInfo(
    val content: String,
    val hasReviewed: Boolean,
    val rating: Int,
    val reviewId: Int
)