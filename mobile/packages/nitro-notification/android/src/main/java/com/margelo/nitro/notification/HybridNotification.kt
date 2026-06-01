package com.margelo.nitro.notification

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import androidx.annotation.Keep
import androidx.core.content.ContextCompat
import com.margelo.nitro.core.Promise

@Keep
class HybridNotification : HybridNotificationSpec() {

  override fun requestPermissions(): Promise<Boolean> {
    return Promise.async {
      val ctx = appContext
      if (ctx == null) {
        return@async false
      }

      // For Android 13+ (API 33+), POST_NOTIFICATIONS permission is required
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        val permission = android.Manifest.permission.POST_NOTIFICATIONS
        val granted = ContextCompat.checkSelfPermission(ctx, permission) == PackageManager.PERMISSION_GRANTED
        return@async granted
      } else {
        // For older Android versions, notification permission is granted by default
        return@async true
      }
    }
  }

  override fun showNotification(title: String, body: String) {
    val ctx = appContext ?: return

    val notificationManager =
      ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

    val channel = NotificationChannel(
      CHANNEL_ID,
      "Lottery Notifications",
      NotificationManager.IMPORTANCE_DEFAULT
    )
    notificationManager.createNotificationChannel(channel)

    val notification = android.app.Notification.Builder(ctx, CHANNEL_ID)
      .setContentTitle(title)
      .setContentText(body)
      .setSmallIcon(android.R.drawable.ic_dialog_info)
      .setAutoCancel(true)
      .build()

    notificationManager.notify(System.currentTimeMillis().toInt(), notification)
  }

  companion object {
    private const val CHANNEL_ID = "lottery_notifications"
    private var appContext: Context? = null

    fun init(context: Context) {
      appContext = context.applicationContext
    }
  }
}
