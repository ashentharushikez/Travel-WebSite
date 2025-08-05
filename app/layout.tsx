import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import FloatingCabButton from "@/components/floating-cab-button"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Traveler's Choice to Ceylon",
  description: "Discover the beauty of Sri Lanka with our expert travel services",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <FloatingCabButton />
      </body>
    </html>
  )
}
