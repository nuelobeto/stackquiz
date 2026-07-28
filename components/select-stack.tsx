"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { STACKS } from "@/lib/stacks"
import { ChevronRight } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useQuizStore } from "@/lib/store/quiz-store"

export const SelectStack = () => {
  const { selectedStack, toggleStack } = useQuizStore()
  const router = useRouter()

  const startQuiz = () => {
    if (selectedStack.length === 0) return
    router.push("/quiz")
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Choose your topics</CardTitle>
        <CardDescription>
          Select one or more stacks below. Each quiz covers core concepts, and
          common gotchas.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {STACKS.map((stack) => (
          <Button
            key={stack.title}
            variant={"outline"}
            className="flex h-full w-full items-start justify-start gap-2 p-3 text-left whitespace-normal"
            onClick={() => toggleStack(stack.title)}
          >
            <div className="flex flex-1 flex-col gap-3">
              <div className="flex items-center gap-2">
                <Image
                  src={`/images/${stack.icon}`}
                  alt={stack.title}
                  width={24}
                  height={24}
                  className="h-6 w-6 min-w-6 rounded-sm"
                />
                <h2 className="font-bold">{stack.title}</h2>
              </div>
              <p className="text-xs text-muted-foreground">
                {stack.description}
              </p>
            </div>
            <Checkbox
              checked={selectedStack.includes(stack.title)}
              onClick={() => toggleStack(stack.title)}
            />
          </Button>
        ))}
      </CardContent>
      <CardFooter className="flex-row justify-end">
        <Button
          size="lg"
          onClick={startQuiz}
          disabled={selectedStack.length === 0}
        >
          Start Quiz <ChevronRight />
        </Button>
      </CardFooter>
    </Card>
  )
}
