import { Logo } from "@/components/logo"
import { SelectStack } from "@/components/select-stack"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "StackQuiz — Test Your Dev Stack Knowledge",
  description:
    "Pick a topic and find out how well you really know the modern JavaScript stack.",
}

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="mb-8 flex max-w-xl flex-col items-center gap-4 text-center">
        <Logo className="h-14 w-14" />
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          How well do you know your stack?
        </h1>
        <p className="text-base text-pretty text-muted-foreground">
          Short, focused quizzes on JavaScript, TypeScript, React and Next.js.
          Take one at a time, or attempt them all in a single run.
        </p>
      </div>

      <SelectStack />
    </div>
  )
}
