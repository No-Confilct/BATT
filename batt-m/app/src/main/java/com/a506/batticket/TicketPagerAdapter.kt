package com.a506.batticket

import android.graphics.Color
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class TicketPagerAdapter(private val tickets: List<Ticket>) : RecyclerView.Adapter<TicketPagerAdapter.TicketViewHolder>() {

    class TicketViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val qrCodeImageView: ImageView = itemView.findViewById(R.id.qrCodeImageView)
        val reservationNumberText: TextView = itemView.findViewById(R.id.reservationNumberText)
        val seatText: TextView = itemView.findViewById(R.id.seatText)
        val priceText: TextView = itemView.findViewById(R.id.priceText)
        val statusText: TextView = itemView.findViewById(R.id.statusText)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): TicketViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_ticket_qr, parent, false)
        return TicketViewHolder(view)
    }

    override fun onBindViewHolder(holder: TicketViewHolder, position: Int) {
        val ticket = tickets[position]
        
        holder.reservationNumberText.text = ticket.reservationNumber
        holder.seatText.text = ticket.seat
        holder.priceText.text = ticket.price
        holder.statusText.text = ticket.status
        
        // 임시 QR 코드 표시 (회색 배경에 텍스트)
        generateTempQRCode(ticket.reservationNumber, holder.qrCodeImageView)
    }

    override fun getItemCount(): Int = tickets.size

    private fun generateTempQRCode(data: String, imageView: ImageView) {
        // 임시로 회색 배경 설정
        imageView.setBackgroundColor(Color.LTGRAY)
        imageView.scaleType = ImageView.ScaleType.CENTER
        // 실제로는 여기서 QR 코드 이미지를 설정하거나 서버에서 받아온 QR 이미지를 표시
    }
}