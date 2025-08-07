package com.a506.batticket

import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.view.View
import android.widget.TextView
import androidx.lifecycle.ViewModelProvider
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.a506.batticket.databinding.ActivityLoginBinding
import com.a506.batticket.databinding.ActivityTicketListBinding
import com.a506.batticket.retrofit.api.TicketViewModel
import com.a506.batticket.retrofit.model.Booking

class TicketListActivity : AppCompatActivity() {
    private lateinit var binding: ActivityTicketListBinding
    private lateinit var ticketViewModel: TicketViewModel
    private lateinit var ticketRecyclerView: RecyclerView
    private lateinit var emptyView: View
    private lateinit var ticketCountText: TextView
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityTicketListBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        initViews()
        observeLiveData()
        ticketViewModel.getTicketList(1)
    }
    
    private fun initViews() {
        ticketViewModel = ViewModelProvider(this)[TicketViewModel::class.java]

        ticketRecyclerView = findViewById(R.id.ticketRecyclerView)
        emptyView = findViewById(R.id.emptyView)
        ticketCountText = findViewById(R.id.ticketCountText)
    }
    private fun observeLiveData() {
        ticketViewModel.ticketList.observe(this) {
            updateUI(it)
        }
    }
    
    private fun setupRecyclerView(recyclerView: RecyclerView, ticketList: List<Booking>) {
        recyclerView.adapter = PerformanceAdapter(ticketList, this)
        ticketRecyclerView.layoutManager = LinearLayoutManager(this)
    }
    
    private fun updateUI(ticketList: List<Booking>) {
        val totalTickets = ticketList.sumOf { it.seatCount }
        
        if (ticketList.isEmpty()) {
            emptyView.visibility = View.VISIBLE
            ticketRecyclerView.visibility = View.GONE
            ticketCountText.text = "티켓 없음"
        } else {
            emptyView.visibility = View.GONE
            ticketRecyclerView.visibility = View.VISIBLE
            setupRecyclerView(binding.ticketRecyclerView, ticketList)
            ticketCountText.text = "총 ${totalTickets}매"
        }
    }
}