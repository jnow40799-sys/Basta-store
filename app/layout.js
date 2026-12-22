import "./globals.css";

export const metadata = {
  title: "Basta Store",
  description: "بستا بیگ اسٹور - خریدیں اور فروخت کریں",
  manifest: "/manifest.webmanifest",
  themeColor: "#111827",
  appleWebApp: {
    capable: true,
    title: "Basta Store",
    statusBarStyle: "default"
  },
  icons: {
    icon: "/basta-icon.svg",
    apple: "/basta-icon.svg"
  }
};

export const viewport = {
  themeColor: "#111827"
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
