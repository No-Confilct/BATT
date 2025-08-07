package com.a506.batticket

import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.view.View
import android.widget.TextView
import androidx.lifecycle.ViewModelProvider
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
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
        setContentView(R.layout.activity_ticket_list)
        
        initViews()
        observeLiveData()
//        loadMockData()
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
//        val ticketList: List<Ticket> =
        recyclerView.adapter = PerformanceAdapter(ticketList, this)
        ticketRecyclerView.layoutManager = LinearLayoutManager(this)
    }
    
//    private fun loadMockData() {
//        // 공연별로 그룹핑된 목데이터 생성
//        val mockPerformances = listOf(
//            Performance(
//                id = "perf_001",
//                title = "뮤지컬 라이온킹",
//                date = "2024.12.25 (수)",
//                time = "19:30",
//                venue = "샤롯데씨어터",
//                tickets = listOf(
//                    Ticket(
//                        "T240101001", "뮤지컬 라이온킹", "2024.12.25 (수)", "19:30",
//                        "샤롯데씨어터", "VIP석 A열 5번", "150,000원", "예매완료", "QR001"
//                    ),
//                    Ticket("T240101002", "뮤지컬 라이온킹", "2024.12.25 (수)", "19:30",
//                           "샤롯데씨어터", "VIP석 A열 6번", "150,000원", "예매완료", "QR002")
//                )
//            ),
//            Performance(
//                id = "perf_002",
//                title = "콘서트 아이유",
//                date = "2024.12.31 (화)",
//                time = "20:00",
//                venue = "올림픽체조경기장",
//                tickets = listOf(
//                    Ticket("T240101003", "콘서트 아이유", "2024.12.31 (화)", "20:00",
//                           "올림픽체조경기장", "스탠딩 A구역", "132,000원", "예매완료", "QR003")
//                )
//            ),
//            Performance(
//                id = "perf_003",
//                title = "연극 햄릿",
//                date = "2025.01.15 (수)",
//                time = "15:00",
//                venue = "대학로 예술극장",
//                tickets = listOf(
//                    Ticket("T240101004", "연극 햄릿", "2025.01.15 (수)", "15:00",
//                           "대학로 예술극장", "R석 3열 12번", "80,000원", "예매완료", "QR004")
//                )
//            )
//        )
//
//        // 어댑터 설정
//        performanceAdapter = PerformanceAdapter(mockPerformances) { performance ->
//            // 공연 클릭 시 상세 화면으로 이동
//            val intent = Intent(this, TicketDetailActivity::class.java)
//            intent.putExtra("performanceId", performance.id)
//            startActivity(intent)
//        }
//        ticketRecyclerView.adapter = performanceAdapter
//
//        // UI 업데이트
//        updateUI(mockPerformances)
//    }
    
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