"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CheckCircle2Icon, XCircleIcon } from "lucide-react"
import { useQuizStore } from "@/lib/store/quiz-store"
import type { IQuizQuestion } from "@/lib/quizzes"

const markdownComponents = {
  code: ({ children }: { children?: React.ReactNode }) => (
    <code className="rounded border border-border/50 bg-muted px-1 py-0.5 font-mono text-sm">
      {children}
    </code>
  ),
  p: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
}

function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown components={markdownComponents}>{children}</ReactMarkdown>
  )
}

export function QuestionCard({
  question,
  onPrev,
  onNext,
  isLastQuestion,
  isFirstQuestion,
}: {
  question: IQuizQuestion
  onNext: () => void
  onPrev: () => void
  isLastQuestion: boolean
  isFirstQuestion: boolean
}) {
  const answer = useQuizStore((state) => state.answers[question.id])
  const answerQuestion = useQuizStore((state) => state.answerQuestion)
  const [showExplanation, setShowExplanation] = useState(false)

  const isAnswered = answer !== undefined
  const isCorrect = answer?.selectedIndex === question.answerIndex

  return (
    <Card className="gap-0 p-0">
      <CardHeader className="border-b bg-muted/50 py-2.5">
        <CardTitle className="text-lg">
          <Markdown>{question.question}</Markdown>
        </CardTitle>
      </CardHeader>
      {!showExplanation ? (
        <CardContent className="flex flex-col gap-2 bg-card py-4">
          {question.options.map((option, index) => {
            const isSelected = answer?.selectedIndex === index
            const isCorrectOption = index === question.answerIndex

            return (
              <Button
                key={option}
                variant="outline"
                disabled={isAnswered}
                onClick={() => answerQuestion(question.id, index)}
                className={cn(
                  "h-fit justify-between p-3 text-left whitespace-normal",
                  isAnswered &&
                    isCorrectOption &&
                    "border-green-500 bg-green-500/10 text-green-600",
                  isAnswered &&
                    isSelected &&
                    !isCorrectOption &&
                    "border-red-500 bg-red-500/10 text-red-600"
                )}
              >
                <span>
                  <Markdown>{option}</Markdown>
                </span>
                {isAnswered && isCorrectOption && (
                  <CheckCircle2Icon className="h-4 w-4 shrink-0" />
                )}
                {isAnswered && isSelected && !isCorrectOption && (
                  <XCircleIcon className="h-4 w-4 shrink-0" />
                )}
              </Button>
            )
          })}
        </CardContent>
      ) : (
        <CardContent className="bg-card py-4">
          <h3 className="mb-2 text-lg font-bold">Explanation</h3>
          <p className="text-sm leading-7 text-muted-foreground">
            <Markdown>{question.explanation}</Markdown>
          </p>
        </CardContent>
      )}

      <CardFooter className="flex-col gap-2">
        {isAnswered && (
          <div className="flex w-full flex-row items-center justify-between">
            <span
              className={cn(
                "text-sm font-medium",
                isCorrect ? "text-green-600" : "text-red-600"
              )}
            >
              {isCorrect ? "Correct!" : "Not quite."}
            </span>
            {!showExplanation ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowExplanation(true)}
              >
                Show explanation
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowExplanation(false)}
              >
                Back to question
              </Button>
            )}
          </div>
        )}
        <div className="flex w-full flex-row gap-2">
          <Button
            variant="outline"
            className="flex-1"
            disabled={isFirstQuestion}
            onClick={onPrev}
          >
            Previous
          </Button>
          {isAnswered && (
            <Button className="flex-1" onClick={onNext}>
              {isLastQuestion ? "Finish" : "Next question"}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
