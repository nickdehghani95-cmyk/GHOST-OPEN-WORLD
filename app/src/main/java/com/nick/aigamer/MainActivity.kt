package com.nick.kidscommunity

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Purple = Color(0xFF6654C8)
private val Pale = Color(0xFFF4F1FF)
private val Ink = Color(0xFF24213A)
private val Muted = Color(0xFF77738D)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { KidsSocialApp() }
    }
}

@Composable
private fun KidsSocialApp() {
    var tab by remember { mutableIntStateOf(0) }
    var showSafety by remember { mutableStateOf(false) }
    MaterialTheme(colorScheme = lightColorScheme(primary = Purple, background = Pale, surface = Color.White)) {
        Scaffold(
            containerColor = Pale,
            topBar = {
                Row(
                    Modifier.fillMaxWidth().background(Color.White).padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(Modifier.size(42.dp).background(Purple, CircleShape), contentAlignment = Alignment.Center) {
                        Text("👑", fontSize = 21.sp)
                    }
                    Spacer(Modifier.width(10.dp))
                    Column(Modifier.weight(1f)) {
                        Text("فضای اجتماعی امن کودکان", color = Ink, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                        Text("فقط برای کاربران کم‌سنِ تأییدشده", color = Muted, fontSize = 11.sp)
                    }
                    IconButton(onClick = { showSafety = true }) {
                        Icon(Icons.Default.Shield, contentDescription = "ایمنی", tint = Purple)
                    }
                }
            },
            bottomBar = {
                NavigationBar(containerColor = Color.White) {
                    NavigationBarItem(selected = tab == 0, onClick = { tab = 0 }, icon = { Icon(Icons.Default.Home, null) }, label = { Text("خانه") })
                    NavigationBarItem(selected = tab == 1, onClick = { tab = 1 }, icon = { Icon(Icons.Default.Chat, null) }, label = { Text("پیام‌ها") })
                    NavigationBarItem(selected = tab == 2, onClick = { tab = 2 }, icon = { Icon(Icons.Default.Person, null) }, label = { Text("حساب من") })
                }
            }
        ) { padding ->
            when (tab) {
                0 -> HomeScreen(Modifier.padding(padding))
                1 -> MessagesScreen(Modifier.padding(padding))
                else -> AccountScreen(Modifier.padding(padding))
            }
        }
        if (showSafety) {
            AlertDialog(
                onDismissRequest = { showSafety = false },
                title = { Text("🛡️ امنیت و حریم خصوصی") },
                text = { Text("این نسخه هنوز به سرور و سرویس واقعی بررسی سن وصل نیست. عکس چهره و کد ملی نباید در این برنامه یا مخزن کد ذخیره شود. تا تکمیل بررسی سن، رضایت‌های لازم و نظارت ایمنی، با افراد ناشناس گفتگو نکن.") },
                confirmButton = { TextButton(onClick = { showSafety = false }) { Text("متوجه شدم") } }
            )
        }
    }
}

@Composable
private fun HomeScreen(modifier: Modifier = Modifier) {
    Column(
        modifier.fillMaxSize().padding(20.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Box(Modifier.size(76.dp).background(Color(0xFFE5DFFF), CircleShape), contentAlignment = Alignment.Center) {
            Icon(Icons.Default.Groups, null, tint = Purple, modifier = Modifier.size(42.dp))
        }
        Spacer(Modifier.height(18.dp))
        Text("اینجا فقط کاربران واقعی و تأییدشده حضور خواهند داشت.", color = Ink, fontSize = 19.sp, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center)
        Spacer(Modifier.height(10.dp))
        Text("فعلاً هیچ حساب یا پست ساختگی نمایش داده نمی‌شود.", color = Muted, textAlign = TextAlign.Center)
        Spacer(Modifier.height(22.dp))
        Card(colors = CardDefaults.cardColors(containerColor = Color.White), shape = RoundedCornerShape(18.dp)) {
            Column(Modifier.padding(16.dp)) {
                Text("ثبت‌نام هنوز فعال نیست", color = Purple, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(6.dp))
                Text("برای فعال‌شدن عضویت واقعی، باید سرور امن و سرویس معتبر بررسی سن راه‌اندازی شوند. برنامه نباید با حدس‌زدن سن از روی عکس صورت تصمیم بگیرد.", color = Ink)
            }
        }
    }
}

@Composable
private fun MessagesScreen(modifier: Modifier = Modifier) {
    Column(modifier.fillMaxSize().padding(20.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
        Icon(Icons.Default.MarkChatUnread, null, tint = Purple, modifier = Modifier.size(52.dp))
        Spacer(Modifier.height(14.dp))
        Text("هنوز گفت‌وگوی واقعی وجود ندارد", color = Ink, fontSize = 18.sp, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(8.dp))
        Text("وقتی سرور امن و حساب‌های تأییدشده راه‌اندازی شوند، پیام‌رسانی فعال می‌شود. هیچ گفت‌وگوی رباتی یا ساختگی نشان داده نمی‌شود.", color = Muted, textAlign = TextAlign.Center)
    }
}

@Composable
private fun AccountScreen(modifier: Modifier = Modifier) {
    Column(modifier.fillMaxSize().padding(20.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
        Icon(Icons.Default.AccountCircle, null, tint = Purple, modifier = Modifier.size(64.dp))
        Spacer(Modifier.height(12.dp))
        Text("حساب کاربری", color = Ink, fontSize = 20.sp, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(8.dp))
        Text("ساخت حساب تا زمان اتصال سرویس امن بررسی سن غیرفعال است.", color = Muted, textAlign = TextAlign.Center)
    }
}
