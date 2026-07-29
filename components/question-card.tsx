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
    <div className="[perspective:1200px]">
      <div
        className={cn(
          "grid transition-transform duration-500 *:col-start-1 *:row-start-1",
          "[-webkit-transform-style:preserve-3d] [transform-style:preserve-3d]",
          showExplanation && "[transform:rotateY(180deg)]"
        )}
      >
        {/* Front: question + options */}
        <Card className="self-start [-webkit-backface-visibility:hidden] [backface-visibility:hidden]">
          <CardHeader>
            <CardTitle className="text-lg">
              <Markdown>{question.question}</Markdown>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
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
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowExplanation(true)}
                >
                  Show explanation
                </Button>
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

        {/* Back: explanation */}
        <Card className="[transform:rotateY(180deg)] self-start [-webkit-backface-visibility:hidden] [backface-visibility:hidden]">
          <CardHeader>
            <CardTitle className="text-lg">Explanation</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground">
              <Markdown>{question.explanation}</Markdown>
            </p>
          </CardContent>
          <CardFooter className="flex-row justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowExplanation(false)}
            >
              Back to question
            </Button>
            <Button size="sm" onClick={onNext}>
              {isLastQuestion ? "Finish" : "Next question"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
