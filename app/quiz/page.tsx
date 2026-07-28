import { QuizSession } from "@/components/quiz-session"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "StackQuiz — Test your JavaScript, TypeScript, React & Next.js",
  description:
    "Pick a topic and find out how well you really know the modern JavaScript stack.",
}

export default function Page() {
  return (
    <div className="flex justify-center">
      <QuizSession />
    </div>
  )
}
