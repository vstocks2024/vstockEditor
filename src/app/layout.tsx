import type { Metadata } from "next";
import "./globals.css";
import { Open_Sans } from "next/font/google";
import { ThemeConfig, ThemeModeScript } from "flowbite-react";
import RouteProgressBar from "@/components/RouteProgressBar";
import AuthStoreInitializer from "@/components/AuthStoreInitializer";
import Script from "next/script";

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
        <AuthStoreInitializer />
        <ThemeConfig dark={false} />
        <RouteProgressBar />
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
