import { JAVASCRIPT_QUESTIONS } from "./javascript-questions"
import { StackTitle } from "./stacks"
import { TYPESCRIPT_QUESTIONS } from "./typescript-questions"

export interface IQuizQuestion {
  id: string
  question: string
  options: string[]
  answer: string
  answerIndex: number
  explanation: string
}

export interface IQuiz {
  stack: StackTitle
  questions: IQuizQuestion[]
}

export const QUIZZES: IQuiz[] = [
  {
    stack: "JavaScript",
    questions: JAVASCRIPT_QUESTIONS,
  },
  {
    stack: "TypeScript",
    questions: TYPESCRIPT_QUESTIONS,
  },
] as const
