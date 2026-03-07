import type { Metadata } from "next";
import "./globals.css";
import { Open_Sans } from "next/font/google";
import { ThemeConfig, ThemeModeScript } from "flowbite-react";
import RouteProgressBar from "@/components/RouteProgressBar";
import Script from "next/script";
import { LoggedInUserContextProvider } from "@/context/useLoggedInUser";

const open_sans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "V-Stocks | Stock Vectors, Videos & Templates",
  description:
    "Your one stop destination for stunning visual content. Vectors, videos, illustrations and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeModeScript />
      </head>
      <body
        className={`${open_sans.variable} font-[family-name:var(--font-open-sans)] antialiased min-h-screen`}
      >
        <LoggedInUserContextProvider>
          <ThemeConfig dark={false} />
          <RouteProgressBar />

          {/* Maintenance banner - visible across the app */}
          {/* <div style={{ background: '#fffbeb', color: '#92400e', padding: '10px 12px', textAlign: 'center', fontWeight: 600, borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
            Maintenance mode ON — kindly do not make any payments right now
          </div> */}

          {/* ✅ Razorpay Script */}
          <Script
            src="https://checkout.razorpay.com/v1/checkout.js"
            strategy="afterInteractive"
          />

          {children}
        </LoggedInUserContextProvider>

      </body>
    </html>
  );
}
