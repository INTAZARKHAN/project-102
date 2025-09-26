import type { Metadata } from "next"
import "./globals.css"
import Navbar from "../components/Navbar"

export const metadata: Metadata = {
  title: "Global Farming Growth",
  description: "Explore farming, its history, growth, challenges, and solutions worldwide.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-green-50 text-gray-900">
        <Navbar />
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}
