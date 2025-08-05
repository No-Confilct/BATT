package com.a506.batticket

import android.content.Intent
import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.widget.Button

class LoginActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_login)

        val kakaoLoginButton: Button = findViewById(R.id.kakaoLoginButton)
        val naverLoginButton: Button = findViewById(R.id.NaverLoginButton)

        // 다음 화면으로 넘어가는 함수
        val openVerificationScreen = {
            // Intent: 다른 컴포넌트(액티비티)를 실행하기 위한 메시지 객체
            val intent = Intent(this, VerificationActivity::class.java)
            startActivity(intent)
        }

        // 카카오 로그인 버튼 클릭 시
        kakaoLoginButton.setOnClickListener {
            // (실제로는 카카오 SDK 로그인 로직 호출 후 성공 시 화면 전환)
            openVerificationScreen()
        }

        // 네이버 로그인 버튼 클릭 시
        naverLoginButton.setOnClickListener {
            // (실제로는 네이버 SDK 로그인 로직 호출 후 성공 시 화면 전환)
            openVerificationScreen()
        }
    }
}