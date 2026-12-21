
import "./globals.css";

export const metadata = {
  title: "Basta Store",
  description: "بستا بیگ اسٹور - خریدیں اور فروخت کریں"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ur" dir="rtl">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
