import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "ACT - Avyukt Core Technology | Custom Software Development",
  description:
    "Transform your business with custom software and innovative digital solutions. Professional development services from ACT.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="font-mona antialiased">{children}</body>
    </html>
  )
}
