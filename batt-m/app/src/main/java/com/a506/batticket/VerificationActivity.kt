package com.a506.batticket

import android.content.Intent
import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.widget.Button
import com.a506.batticket.presentation.ticket.TicketListActivity

class VerificationActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_verification)

        val verifyButton: Button = findViewById(R.id.verifyButton)

        // 본인인증 하러가기 버튼
        verifyButton.setOnClickListener {
            // TODO: 실제로는 Toss 본인인증 SDK 연동
            // 성공 시 다음 화면으로 이동
            val intent = Intent(this, TicketListActivity::class.java)
            startActivity(intent)
        }
    }
}