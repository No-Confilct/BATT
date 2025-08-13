package com.a506.batticket.presentation.login

import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import com.a506.batticket.data.api.RetrofitService

class MemberViewModel : ViewModel() {
    private val retrofitService = RetrofitService().getRetrofit()

    private val _jwtToken = MutableLiveData<String>()
    val jwtToken : LiveData<String> get() = _jwtToken

    fun getJwtToken()

}