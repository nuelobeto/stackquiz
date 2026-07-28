"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useQuizStore } from "@/lib/store/quiz-store"
import { QUIZZES } from "@/lib/quizzes"
import { QuestionCard } from "./question-card"
import { IStack, STACKS } from "@/lib/stacks"
import Image from "next/image"
import { Separator } from "./ui/separator"

// function shuffle<T>(arr: T[]): T[] {
//   const copy = [...arr]
//   for (let i = copy.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1))
//     ;[copy[i], copy[j]] = [copy[j], copy[i]]
//   }
//   return copy
// }

export const QuizSession = () => {
  const { selectedStack, hasHydrated, answers } = useQuizStore()
  const router = useRouter()

  const _selectedStack = selectedStack
    .map((s) => STACKS.find((_s) => _s.title === s))
    .filter((s): s is IStack => s !== undefined)

  useEffect(() => {
    if (hasHydrated && selectedStack.length === 0) {
      router.replace("/")
    }
  }, [hasHydrated, selectedStack, router])

  const questions = useMemo(() => {
    if (!hasHydrated) return []
    // const pool = QUIZZES.filter((quiz) =>
    //   selectedStack.includes(quiz.stack)
    // ).flatMap((quiz) => quiz.questions)
    // return shuffle(pool)
    return QUIZZES.filter((quiz) => selectedStack.includes(quiz.stack)).flatMap(
      (quiz) => quiz.questions
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasHydrated])

  const [currentIndex, setCurrentIndex] = useState(0)

  if (!hasHydrated || selectedStack.length === 0) {
    return null
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl text-center text-muted-foreground">
        No questions found for the selected stacks.
      </div>
    )
  }

  const score = questions.filter(
    (q) => answers[q.id]?.selectedIndex === q.answerIndex
  ).length

  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {_selectedStack.map((stack) => (
          <div
            key={stack.title}
            className="flex items-center gap-2 rounded-lg bg-card p-2"
          >
            <Image
              src={`/images/${stack.icon}`}
              alt={stack.title}
              width={24}
              height={24}
              className="h-6 w-6 min-w-6 rounded-sm"
            />
            <h2 className="text-sm font-bold">{stack.title}</h2>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span>
          Score: {score} / {questions.length}
        </span>
      </div>

      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        onNext={() => setCurrentIndex((i) => i + 1)}
        onPrev={() => setCurrentIndex((i) => i - 1)}
        isLastQuestion={isLastQuestion}
        isFirstQuestion={currentIndex === 0}
      />
    </div>
  )
}
