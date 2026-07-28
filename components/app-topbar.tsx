"use client"

import { useTheme } from "next-themes"
import { Button } from "./ui/button"
import { SidebarTrigger } from "./ui/sidebar"
import { MoonIcon, SunIcon } from "lucide-react"

export const AppTopbar = () => {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 left-0 z-50 flex h-14 w-full items-center justify-between border-b bg-background px-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <h1>Topic</h1>
      </div>

      <Button
        size="icon-sm"
        variant="ghost"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        <SunIcon className="h-4.5 w-4.5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <MoonIcon className="absolute h-4.5 w-4.5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </header>
  )
}
