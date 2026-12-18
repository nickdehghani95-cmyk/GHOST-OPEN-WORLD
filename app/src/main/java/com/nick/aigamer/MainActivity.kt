package com.nick.kidscommunity

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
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
private val CardBg = Color.White

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { KidsSocialApp() }
    }
}

private data class SamplePost(val name: String, val initials: String, val text: String, val likes: Int, val tint: Color)

@Composable
private fun KidsSocialApp() {
    var tab by remember { mutableStateOf(0) }
    var liked by remember { mutableStateOf(setOf<Int>()) }
    var showSafety by remember { mutableStateOf(false) }
    val posts = remember {
        listOf(
            SamplePost("آرین", "آ", "امروز یک نقاشی از منظومهٔ شمسی کشیدم! 🪐", 12, Color(0xFFE5DFFF)),
            SamplePost("رها", "ر", "کتاب داستان تازه‌ام خیلی جالب است 📚", 8, Color(0xFFFFE7D8)),
            SamplePost("پارسا", "پ", "کسی بازی فکری دوست دارد؟ 🧩", 15, Color(0xFFDDF4E8))
        )
    }
    MaterialTheme(colorScheme = lightColorScheme(primary = Purple, background = Pale, surface = CardBg)) {
        Scaffold(
            containerColor = Pale,
            topBar = {
                Column(Modifier.fillMaxWidth().background(CardBg)) {
                    Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
                        Box(Modifier.size(42.dp).background(Purple, CircleShape), contentAlignment = Alignment.Center) { Text("👑", fontSize = 21.sp) }
                        Spacer(Modifier.width(10.dp))
                        Column(Modifier.weight(1f)) {
                            Text("فضای اجتماعی امن کودکان", color = Ink, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                            Text("دوستی، یادگیری و مهربانی", color = Muted, fontSize = 11.sp)
                        }
                        IconButton(onClick = { showSafety = true }) { Icon(Icons.Default.Shield, contentDescription = "ایمنی", tint = Purple) }
                    }
                    HorizontalDivider(color = Pale)
                }
            },
            bottomBar = {
                NavigationBar(containerColor = CardBg) {
                    NavigationBarItem(selected = tab == 0, onClick = { tab = 0 }, icon = { Icon(Icons.Default.Home, null) }, label = { Text("خانه") })
                    NavigationBarItem(selected = tab == 1, onClick = { tab = 1 }, icon = { Icon(Icons.Default.Chat, null) }, label = { Text("پیام‌ها") })
                    NavigationBarItem(selected = tab == 2, onClick = { tab = 2 }, icon = { Icon(Icons.Default.Person, null) }, label = { Text("حساب من") })
                }
            }
        ) { padding ->
            when (tab) {
                0 -> FeedScreen(posts, liked, { index -> liked = if (index in liked) liked - index else liked + index }, Modifier.padding(padding))
                1 -> MessagesScreen(Modifier.padding(padding))
                else -> ProfileScreen(Modifier.padding(padding))
            }
        }
        if (showSafety) {
            AlertDialog(onDismissRequest = { showSafety = false }, title = { Text("🛡️ راهنمای امنیت") },
                text = { Text("نام کامل، نشانی، شماره تلفن، رمز عبور یا موقعیت مکانی خود را با دیگران به اشتراک نگذار. اگر کسی ناراحتت کرد، گفتگو را متوقف کن و به یک بزرگسال مورداعتماد خبر بده. این نسخه نمایشی است و پیام‌ها آنلاین ارسال نمی‌شوند.") },
                confirmButton = { TextButton(onClick = { showSafety = false }) { Text("متوجه شدم") } })
        }
    }
}

@Composable
private fun FeedScreen(posts: List<SamplePost>, liked: Set<Int>, onLike: (Int) -> Unit, modifier: Modifier = Modifier) {
    LazyColumn(modifier.fillMaxSize().padding(horizontal = 14.dp), contentPadding = PaddingValues(vertical = 14.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        item {
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text("سلام دوست خوبم! 🌈", color = Ink, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                    Text("اینجا با مهربانی با هم دوست می‌شویم.", color = Muted, fontSize = 12.sp)
                }
                AssistChip(onClick = {}, label = { Text("قوانین دوستی") }, leadingIcon = { Icon(Icons.Default.Favorite, null) })
            }
        }
        items(posts.indices.toList()) { index ->
            val post = posts[index]
            Card(shape = RoundedCornerShape(18.dp), colors = CardDefaults.cardColors(containerColor = CardBg), elevation = CardDefaults.cardElevation(1.dp)) {
                Column(Modifier.fillMaxWidth().padding(14.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(Modifier.size(40.dp).background(post.tint, CircleShape), contentAlignment = Alignment.Center) { Text(post.initials, color = Ink, fontWeight = FontWeight.Bold, fontSize = 18.sp) }
                        Spacer(Modifier.width(9.dp))
                        Text(post.name, color = Ink, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                        IconButton(onClick = {}) { Icon(Icons.Default.MoreHoriz, contentDescription = "بیشتر", tint = Muted) }
                    }
                    Spacer(Modifier.height(8.dp))
                    Text(post.text, color = Ink, fontSize = 15.sp)
                    Spacer(Modifier.height(12.dp))
                    Box(Modifier.fillMaxWidth().height(100.dp).background(post.tint, RoundedCornerShape(12.dp)), contentAlignment = Alignment.Center) { Text("✨", fontSize = 42.sp) }
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        TextButton(onClick = { onLike(index) }) {
                            Icon(if (index in liked) Icons.Default.Favorite else Icons.Default.FavoriteBorder, null, tint = Purple)
                            Spacer(Modifier.width(5.dp))
                            Text(if (index in liked) "پسندیدم" else "پسندیدن")
                        }
                        val likeCount = post.likes + (if (index in liked) 1 else 0)
                        Text("$likeCount پسند", color = Muted, fontSize = 12.sp)
                        Spacer(Modifier.weight(1f))
                        TextButton(onClick = {}) { Icon(Icons.Default.Flag, null); Text("گزارش") }
                    }
                }
            }
        }
        item { Text("این‌ها پست‌های نمونه هستند؛ هنوز هیچ کاربری به اینترنت متصل نیست.", color = Muted, fontSize = 11.sp, textAlign = TextAlign.Center, modifier = Modifier.fillMaxWidth().padding(8.dp)) }
    }
}

@Composable
private fun MessagesScreen(modifier: Modifier = Modifier) {
    var selected by remember { mutableStateOf(false) }
    var draft by remember { mutableStateOf("") }
    var sent by remember { mutableStateOf(listOf<String>()) }
    Column(modifier.fillMaxSize().padding(14.dp)) {
        Text("پیام‌های من", color = Ink, fontSize = 21.sp, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(10.dp))
        if (!selected) {
            Card(colors = CardDefaults.cardColors(containerColor = CardBg), shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth().clickable { selected = true }) {
                Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(44.dp).background(Color(0xFFDDF4E8), CircleShape), contentAlignment = Alignment.Center) { Text("س", color = Ink, fontWeight = FontWeight.Bold) }
                    Spacer(Modifier.width(10.dp))
                    Column(Modifier.weight(1f)) {
                        Text("سارا (گفت‌وگوی نمونه)", color = Ink, fontWeight = FontWeight.Bold)
                        Text("سلام! حالت چطوره؟", color = Muted, fontSize = 12.sp)
                    }
                    Icon(Icons.Default.ChevronLeft, null, tint = Muted)
                }
            }
        } else {
            TextButton(onClick = { selected = false }) { Icon(Icons.Default.ArrowForward, null); Text("بازگشت به پیام‌ها") }
            LazyColumn(Modifier.weight(1f).fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                item { MessageBubble("سلام! حالت چطوره؟", false) }
                item { MessageBubble("خوبم، ممنون!", true) }
                items(sent) { MessageBubble(it, true) }
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
                OutlinedTextField(value = draft, onValueChange = { draft = it }, modifier = Modifier.weight(1f), placeholder = { Text("پیام نمونه...") }, shape = RoundedCornerShape(14.dp), singleLine = true)
                IconButton(onClick = { if (draft.isNotBlank()) { sent = sent + draft; draft = "" } }) { Icon(Icons.Default.Send, null, tint = Purple) }
            }
        }
        Spacer(Modifier.height(8.dp))
        Text("گفت‌وگوها در این نسخه فقط روی همین گوشی نمایشی هستند و آنلاین ارسال نمی‌شوند.", color = Muted, fontSize = 11.sp)
    }
}

@Composable
private fun MessageBubble(text: String, mine: Boolean) {
    Row(Modifier.fillMaxWidth(), horizontalArrangement = if (mine) Arrangement.End else Arrangement.Start) {
        Text(text, color = Ink, modifier = Modifier.widthIn(max = 260.dp).background(if (mine) Color(0xFFE7E1FF) else CardBg, RoundedCornerShape(14.dp)).padding(12.dp))
    }
}

@Composable
private fun ProfileScreen(modifier: Modifier = Modifier) {
    Column(modifier.fillMaxSize().padding(18.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        Spacer(Modifier.height(18.dp))
        Box(Modifier.size(82.dp).background(Color(0xFFE5DFFF), CircleShape), contentAlignment = Alignment.Center) { Icon(Icons.Default.Face, null, tint = Purple, modifier = Modifier.size(48.dp)) }
        Spacer(Modifier.height(10.dp))
        Text("دوست کوچک", color = Ink, fontSize = 20.sp, fontWeight = FontWeight.Bold)
        Text("حساب نمایشی", color = Muted, fontSize = 12.sp)
        Spacer(Modifier.height(18.dp))
        Card(colors = CardDefaults.cardColors(containerColor = CardBg), shape = RoundedCornerShape(16.dp)) {
            Column(Modifier.padding(16.dp)) {
                Text("یادآوری مهم", color = Purple, fontWeight = FontWeight.Bold)
                Text("این برنامه در حال ساخت است. برای ساخت حساب واقعی، اجازه و همراهی سرپرست لازم خواهد بود.", color = Ink)
            }
        }
        Spacer(Modifier.height(12.dp))
        OutlinedButton(onClick = {}) { Icon(Icons.Default.Report, null); Spacer(Modifier.width(6.dp)); Text("گزارش مشکل") }
    }
}
