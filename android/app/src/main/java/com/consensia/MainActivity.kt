package com.consensia

import android.os.Bundle
import android.view.View
import android.view.WindowManager
import android.graphics.Color
import com.swmansion.rnscreens.fragment.restoration.RNScreensFragmentFactory
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        supportFragmentManager.fragmentFactory = RNScreensFragmentFactory()
        super.onCreate(savedInstanceState)
    }

    override fun onResume() {
        super.onResume()

        // Reset Status Bar visibility
        window.clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN)
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS)

        // Set your preferred status bar color (#0E2B60)
        window.statusBarColor = Color.parseColor("#0E2B60")

        // Since background is dark → use LIGHT icons (white icons)
        window.decorView.systemUiVisibility = 0
    }

    override fun getMainComponentName(): String = "consensia"

    override fun createReactActivityDelegate(): ReactActivityDelegate =
        DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
}
