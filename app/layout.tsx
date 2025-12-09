import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { BottomNavWrapper } from "@/components/agrios/bottom-nav-wrapper"
import "./globals.css"

const notoSans = Noto_Sans({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600"] })

export const metadata: Metadata = {
  title: "AgriOS - Farmer's Operating System",
  description: "Voice-first farming intelligence for Indian farmers",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${notoSans.className} antialiased`}>
        <BottomNavWrapper />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
