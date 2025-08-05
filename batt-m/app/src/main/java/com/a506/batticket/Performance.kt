package com.a506.batticket

data class Performance(
    val id: String,
    val title: String,
    val date: String,
    val time: String,
    val venue: String,
    val tickets: List<Ticket>
) {
    val ticketCount: Int get() = tickets.size
    val totalPrice: String get() {
        val total = tickets.sumOf { 
            it.price.replace(",", "").replace("원", "").toIntOrNull() ?: 0 
        }
        return "${String.format("%,d", total)}원"
    }
}