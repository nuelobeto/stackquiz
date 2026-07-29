import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
// import { SidebarProvider } from "@/components/ui/sidebar"
// import { AppSidebar } from "@/components/app-sidebar"
import { AppTopbar } from "@/components/app-topbar"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://stackquiz-two.vercel.app"),
  title: {
    default: "StackQuiz — Test Your Dev Stack Knowledge",
    template: "%s | StackQuiz",
  },
  description:
    "StackQuiz helps developers sharpen their skills with interactive quizzes across languages, frameworks, and tools.",
  keywords: [
    "dev quiz",
    "programming quiz",
    "coding trivia",
    "software developer quiz",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>
          {/* <SidebarProvider> */}
          {/* <AppSidebar /> */}
          <div className="relative w-full min-w-0">
            <AppTopbar />
            <main className="px-4 py-12">{children}</main>
          </div>
          {/* </SidebarProvider> */}
        </ThemeProvider>
      </body>
    </html>
  )
}
