package com.nick.gamingemulator

import android.net.Uri
import android.os.Bundle
import android.view.KeyEvent
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

class MainActivity : ComponentActivity() {
    private var controllerCallback: ((String) -> Unit)? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = android.graphics.Color.rgb(10, 10, 13)
        window.navigationBarColor = android.graphics.Color.rgb(10, 10, 13)
        setContent { EmulatorHome { callback -> controllerCallback = callback } }
    }

    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        val isPad = (event.source and android.view.InputDevice.SOURCE_GAMEPAD) == android.view.InputDevice.SOURCE_GAMEPAD ||
            (event.source and android.view.InputDevice.SOURCE_JOYSTICK) == android.view.InputDevice.SOURCE_JOYSTICK
        if (isPad) {
            val label = when (event.keyCode) {
                KeyEvent.KEYCODE_BUTTON_A -> "دکمه ✕"
                KeyEvent.KEYCODE_BUTTON_B -> "دکمه ◯"
                KeyEvent.KEYCODE_BUTTON_X -> "دکمه □"
                KeyEvent.KEYCODE_BUTTON_Y -> "دکمه △"
                KeyEvent.KEYCODE_BUTTON_L1 -> "L1"
                KeyEvent.KEYCODE_BUTTON_R1 -> "R1"
                KeyEvent.KEYCODE_BUTTON_START -> "OPTIONS"
                KeyEvent.KEYCODE_BUTTON_SELECT -> "CREATE"
                else -> "ورودی دسته (${event.keyCode})"
            }
            controllerCallback?.invoke(label)
            return true
        }
        return super.dispatchKeyEvent(event)
    }
}

private val Bg = Color(0xFF090A0E)
private val Panel = Color(0xFF15171E)
private val Red = Color(0xFFFF343F)
private val Muted = Color(0xFF9CA3AF)

@Composable
private fun EmulatorHome(setControllerCallback: (((String) -> Unit) -> Unit)) {
    var selectedFile by remember { mutableStateOf("هنوز فایلی انتخاب نشده") }
    var lastInput by remember { mutableStateOf("منتظر ورودی دسته…") }
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri: Uri? ->
        uri?.let { selectedFile = it.lastPathSegment?.substringAfterLast('/') ?: "فایل انتخاب شد" }
    }
    SideEffect { setControllerCallback { lastInput = it } }

    MaterialTheme(colorScheme = darkColorScheme(
        background = Bg, surface = Panel, primary = Red,
        onBackground = Color.White, onSurface = Color.White
    )) {
        Row(
            Modifier.fillMaxSize().background(Bg).padding(18.dp),
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Column(Modifier.weight(1.05f).fillMaxHeight()) {
                Text("NICK", color = Red, fontSize = 14.sp, fontWeight = FontWeight.Black)
                Text("GAMING EMULATOR", color = Color.White, fontSize = 27.sp, fontWeight = FontWeight.ExtraBold)
                Text("YOUR GAME HUB", color = Muted, fontSize = 11.sp, letterSpacing = 3.sp)
                Spacer(Modifier.height(18.dp))
                CardBlock {
                    Text("کتابخانه بازی‌ها", color = Color.White, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(8.dp))
                    Text(selectedFile, color = Muted, fontSize = 12.sp, maxLines = 1)
                    Spacer(Modifier.height(10.dp))
                    Button(
                        onClick = { picker.launch(arrayOf("*/*")) },
                        colors = ButtonDefaults.buttonColors(containerColor = Red)
                    ) { Text("انتخاب فایل بازی") }
                }
                Spacer(Modifier.height(12.dp))
                CardBlock {
                    Text("دسته بازی", color = Color.White, fontWeight = FontWeight.Bold)
                    Text("دسته را با بلوتوث یا USB وصل کن", color = Muted, fontSize = 12.sp)
                    Spacer(Modifier.height(6.dp))
                    Text(lastInput, color = Red, fontWeight = FontWeight.SemiBold)
                }
            }
            Column(Modifier.weight(1f).fillMaxHeight()) {
                Text("کنسول‌ها", color = Color.White, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(8.dp))
                val consoles = listOf(
                    "PlayStation 1" to "نیازمند هسته سازگار",
                    "PlayStation 2" to "نیازمند هسته سازگار",
                    "PSP" to "نیازمند هسته سازگار",
                    "Nintendo Switch" to "در این نسخه فعال نیست",
                    "PS3 / PS4 / PS5 / Xbox" to "در این نسخه پشتیبانی اجرایی ندارد"
                )
                LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(consoles) { item ->
                        CardBlock {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Column(Modifier.weight(1f)) {
                                    Text(item.first, color = Color.White, fontWeight = FontWeight.Bold)
                                    Text(item.second, color = Muted, fontSize = 11.sp)
                                }
                                Text("›", color = Red, fontSize = 25.sp)
                            }
                        }
                    }
                }
                Spacer(Modifier.height(8.dp))
                Text("این نسخه لانچر و تست دسته است؛ هنوز شبیه‌ساز داخلی ندارد.", color = Muted, fontSize = 10.sp)
            }
        }
    }
}

@Composable
private fun CardBlock(content: @Composable ColumnScope.() -> Unit) {
    Column(
        Modifier.fillMaxWidth()
            .border(1.dp, Color(0xFF292C36), RoundedCornerShape(14.dp))
            .background(Panel, RoundedCornerShape(14.dp))
            .padding(14.dp),
        content = content
    )
}
