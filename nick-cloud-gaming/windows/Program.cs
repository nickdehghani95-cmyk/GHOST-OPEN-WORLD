using System.Diagnostics;
using System.Drawing;

namespace NickCloudGamingHost;

internal static class Program
{
    [STAThread]
    private static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new MainForm());
    }
}

internal sealed class MainForm : Form
{
    public MainForm()
    {
        Text = "Nick Cloud Gaming";
        Width = 620;
        Height = 390;
        MinimumSize = new Size(560, 340);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = Color.FromArgb(18, 20, 27);
        ForeColor = Color.White;
        Font = new Font("Segoe UI", 10);
        RightToLeft = RightToLeft.Yes;
        RightToLeftLayout = true;

        var layout = new TableLayoutPanel
        {
            Dock = DockStyle.Fill,
            Padding = new Padding(26),
            ColumnCount = 1,
            RowCount = 5,
            BackColor = BackColor
        };
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 58));
        layout.RowStyles.Add(new RowStyle(SizeType.Percent, 100));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 58));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 58));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 32));
        Controls.Add(layout);

        layout.Controls.Add(new Label
        {
            Text = "NICK CLOUD GAMING",
            Dock = DockStyle.Fill,
            TextAlign = ContentAlignment.MiddleCenter,
            Font = new Font("Segoe UI", 19, FontStyle.Bold),
            ForeColor = Color.FromArgb(255, 75, 75)
        }, 0, 0);

        layout.Controls.Add(new Label
        {
            Text = "برای پخش بازی‌های کامپیوتر روی گوشی، ابتدا Sunshine را روی ویندوز نصب و تنظیم کنید. سپس روی گوشی از یک برنامهٔ سازگار مانند Moonlight استفاده کنید.\n\nاین نسخه یک راه‌انداز اولیه است؛ کنترلر لمسی اختصاصی و استریم داخلی Nick هنوز در آن پیاده‌سازی نشده‌اند.",
            Dock = DockStyle.Fill,
            TextAlign = ContentAlignment.MiddleCenter,
            ForeColor = Color.Gainsboro
        }, 0, 1);

        var download = MakeButton("صفحهٔ رسمی دریافت Sunshine");
        download.Click += (_, _) => OpenUrl("https://github.com/LizardByte/Sunshine/releases/latest");
        layout.Controls.Add(download, 0, 2);

        var settings = MakeButton("باز کردن تنظیمات Sunshine");
        settings.Click += (_, _) => OpenUrl("https://localhost:47990");
        layout.Controls.Add(settings, 0, 3);

        layout.Controls.Add(new Label
        {
            Text = "Nick Cloud Gaming • نسخهٔ اولیهٔ ویندوز",
            Dock = DockStyle.Fill,
            TextAlign = ContentAlignment.MiddleCenter,
            ForeColor = Color.Gray
        }, 0, 4);
    }

    private static Button MakeButton(string text) => new()
    {
        Text = text,
        Dock = DockStyle.Fill,
        FlatStyle = FlatStyle.Flat,
        BackColor = Color.FromArgb(190, 35, 48),
        ForeColor = Color.White,
        Font = new Font("Segoe UI", 11, FontStyle.Bold),
        Cursor = Cursors.Hand,
        Margin = new Padding(0, 5, 0, 5)
    };

    private static void OpenUrl(string url)
    {
        try
        {
            Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
        }
        catch (Exception ex)
        {
            MessageBox.Show(ex.Message, "Nick Cloud Gaming",
                MessageBoxButtons.OK, MessageBoxIcon.Warning);
        }
    }
}
