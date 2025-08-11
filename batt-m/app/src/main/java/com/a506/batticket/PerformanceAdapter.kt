package com.a506.batticket

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class PerformanceAdapter(
    private val performances: List<Performance>,
    private val onPerformanceClick: (Performance) -> Unit
) : RecyclerView.Adapter<PerformanceAdapter.PerformanceViewHolder>() {

    class PerformanceViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val performanceTitleText: TextView = itemView.findViewById(R.id.performanceTitleText)
        val ticketCountBadge: TextView = itemView.findViewById(R.id.ticketCountBadge)
        val performanceDateTimeText: TextView = itemView.findViewById(R.id.performanceDateTimeText)
        val performanceVenueText: TextView = itemView.findViewById(R.id.performanceVenueText)
        val totalPriceText: TextView = itemView.findViewById(R.id.totalPriceText)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): PerformanceViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_performance, parent, false)
        return PerformanceViewHolder(view)
    }

    override fun onBindViewHolder(holder: PerformanceViewHolder, position: Int) {
        val performance = performances[position]
        
        holder.performanceTitleText.text = performance.title
        holder.ticketCountBadge.text = "${performance.ticketCount}매"
        holder.performanceDateTimeText.text = "${performance.date} ${performance.time}"
        holder.performanceVenueText.text = performance.venue
        holder.totalPriceText.text = performance.totalPrice
        
        holder.itemView.setOnClickListener {
            onPerformanceClick(performance)
        }
    }

    override fun getItemCount(): Int = performances.size
}