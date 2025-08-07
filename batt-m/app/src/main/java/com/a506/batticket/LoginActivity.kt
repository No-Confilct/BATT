package com.a506.batticket

import android.content.Intent
import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.widget.Button
import com.a506.batticket.databinding.ActivityLoginBinding

class LoginActivity : AppCompatActivity() {
    private lateinit var binding: ActivityLoginBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        binding = ActivityLoginBinding.inflate(layoutInflater)
        setContentView(binding.root)
        // 다음 화면으로 넘어가는 함수
        val openVerificationScreen = {
            // Intent: 다른 컴포넌트(액티비티)를 실행하기 위한 메시지 객체
            val intent = Intent(this, VerificationActivity::class.java)
            startActivity(intent)
        }

        // 카카오 로그인 버튼 클릭 시
        binding.kakaoLoginButton.setOnClickListener {
            // (실제로는 카카오 SDK 로그인 로직 호출 후 성공 시 화면 전환)

            openVerificationScreen()
        }

        // 네이버 로그인 버튼 클릭 시
        binding.naverLoginButton.setOnClickListener {
            // (실제로는 네이버 SDK 로그인 로직 호출 후 성공 시 화면 전환)
            openVerificationScreen()
        }
    }


}