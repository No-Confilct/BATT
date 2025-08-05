package com.a506.batticket

import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.widget.TextView
import androidx.viewpager2.widget.ViewPager2
import com.google.android.material.tabs.TabLayout
import com.google.android.material.tabs.TabLayoutMediator

class TicketDetailActivity : AppCompatActivity() {
    
    private lateinit var viewPager: ViewPager2
    private lateinit var tabLayout: TabLayout
    private lateinit var performanceTitleText: TextView
    private lateinit var performanceInfoText: TextView
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_ticket_detail)
        
        initViews()
        setupData()
    }
    
    private fun initViews() {
        viewPager = findViewById(R.id.ticketViewPager)
        tabLayout = findViewById(R.id.ticketTabLayout)
        performanceTitleText = findViewById(R.id.performanceTitleText)
        performanceInfoText = findViewById(R.id.performanceInfoText)
    }
    
    private fun setupData() {
        // Intent에서 공연 데이터 받아오기 (실제로는 Serializable이나 Parcelable 사용)
        val performanceId = intent.getStringExtra("performanceId") ?: ""
        
        // 목데이터에서 해당 공연 찾기
        val performance = getMockPerformances().find { it.id == performanceId }
        
        performance?.let {
            performanceTitleText.text = it.title
            performanceInfoText.text = "${it.date} ${it.time} | ${it.venue}"
            
            // ViewPager2 어댑터 설정
            val adapter = TicketPagerAdapter(it.tickets)
            viewPager.adapter = adapter
            
            // TabLayout과 ViewPager2 연결
            TabLayoutMediator(tabLayout, viewPager) { tab, position ->
                tab.text = "${position + 1}번째 티켓"
            }.attach()
        }
    }
    
    private fun getMockPerformances(): List<Performance> {
        // 실제로는 TicketListActivity에서 전달받거나 공통 데이터 소스 사용
        return listOf(
            Performance(
                id = "perf_001",
                title = "뮤지컬 라이온킹",
                date = "2024.12.25 (수)",
                time = "19:30",
                venue = "샤롯데씨어터",
                tickets = listOf(
                    Ticket("T240101001", "뮤지컬 라이온킹", "2024.12.25 (수)", "19:30", 
                           "샤롯데씨어터", "VIP석 A열 5번", "150,000원", "예매완료", "QR001"),
                    Ticket("T240101002", "뮤지컬 라이온킹", "2024.12.25 (수)", "19:30", 
                           "샤롯데씨어터", "VIP석 A열 6번", "150,000원", "예매완료", "QR002")
                )
            ),
            Performance(
                id = "perf_002", 
                title = "콘서트 아이유",
                date = "2024.12.31 (화)",
                time = "20:00",
                venue = "올림픽체조경기장",
                tickets = listOf(
                    Ticket("T240101003", "콘서트 아이유", "2024.12.31 (화)", "20:00",
                           "올림픽체조경기장", "스탠딩 A구역", "132,000원", "예매완료", "QR003")
                )
            )
        )
    }
}