package com.a506.batticket

import android.app.Application
import android.util.Log
import com.kakao.sdk.common.KakaoSdk
import com.kakao.sdk.common.util.Utility
import com.navercorp.nid.NaverIdLoginSDK

class BATTApplication : Application() {
    override fun onCreate() {
        super.onCreate()

        KakaoSdk.init(this, BuildConfig.NATIVE_APP_KEY)
        NaverIdLoginSDK.init(this)
//        var keyHash = Utility.getKeyHash(this)
//        Log.d("key hash", keyHash )
    }
}