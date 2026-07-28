"use client"

import { useTheme } from "next-themes"
import { Button } from "./ui/button"
// import { SidebarTrigger } from "./ui/sidebar"
import { Code2Icon, MoonIcon, RotateCcw, SunIcon } from "lucide-react"
import Link from "next/link"
import { useQuizStore } from "@/lib/store/quiz-store"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useState } from "react"

export const AppTopbar = () => {
  const [openResetDialog, setOpenResetDialog] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const { clearAnswers, clearSelectedStack, selectedStack, answers } =
    useQuizStore()

  const hasProgress =
    selectedStack.length > 0 || Object.keys(answers).length > 0

  const resetProgress = () => {
    clearAnswers()
    clearSelectedStack()
    setOpenResetDialog(false)
  }

  return (
    <header className="sticky top-0 left-0 z-50 flex h-14 w-full items-center justify-between border-b bg-background px-4">
      <div className="flex items-center gap-2">
        {/* <SidebarTrigger /> */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex items-center justify-center rounded-md bg-primary p-1.5">
            <Code2Icon className="h-4.5 w-4.5" />
          </span>
          <span className="font-bold group-data-[collapsible=icon]:hidden">
            StackQuiz
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <AlertDialog open={openResetDialog} onOpenChange={setOpenResetDialog}>
          <AlertDialogTrigger
            render={
              <Button variant="secondary" disabled={!hasProgress}>
                Reset <RotateCcw />
              </Button>
            }
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently reset your
                progress.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={resetProgress} variant="destructive">
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <SunIcon className="h-4.5 w-4.5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <MoonIcon className="absolute h-4.5 w-4.5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  )
}
