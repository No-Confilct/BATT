package com.a506.batticket

import android.graphics.Color
import android.text.Layout
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.a506.batticket.databinding.ItemTicketQrBinding
import com.a506.batticket.retrofit.model.TicketModel

class TicketPagerAdapter(private val tickets: List<TicketModel>) : RecyclerView.Adapter<RecyclerView.ViewHolder>() {
    private fun generateTempQRCode(data: String, imageView: ImageView) {
        // 임시로 회색 배경 설정
        imageView.setBackgroundColor(Color.LTGRAY)
        imageView.scaleType = ImageView.ScaleType.CENTER
        // 실제로는 여기서 QR 코드 이미지를 설정하거나 서버에서 받아온 QR 이미지를 표시
    }
    inner class TicketViewHolder(val binding: ItemTicketQrBinding) : RecyclerView.ViewHolder(binding.root) {
        fun bind(ticket: TicketModel) {

            binding.reservationNumberText.text = ticket.reservationNumber
            binding.seatText.text = ticket.seat
            binding.priceText.text = ticket.price
            // 임시 QR 코드 표시 (회색 배경에 텍스트)
            generateTempQRCode(ticket.reservationNumber, binding.qrCodeImageView)
        }
//        val qrCodeImageView: ImageView = itemView.findViewById(R.id.qrCodeImageView)
//        val reservationNumberText: TextView = itemView.findViewById(R.id.reservationNumberText)
//        val seatText: TextView = itemView.findViewById(R.id.seatText)
//        val priceText: TextView = itemView.findViewById(R.id.priceText)
//        val statusText: TextView = itemView.findViewById(R.id.statusText)
    }

//    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): TicketViewHolder {
//        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_ticket_qr, parent, false)
//        return TicketViewHolder(view)
//    }
    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecyclerView.ViewHolder =
    TicketViewHolder(ItemTicketQrBinding.inflate(
        LayoutInflater.from(parent.context), parent, false))

    override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
        (holder as TicketViewHolder).bind(tickets[position])
    }

    override fun getItemCount(): Int = tickets.size

}