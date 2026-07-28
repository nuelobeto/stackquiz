import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { StackTitle } from "@/lib/stacks"

interface QuizAnswer {
  questionId: string
  selectedIndex: number
}

interface QuizState {
  selectedStack: StackTitle[]
  toggleStack: (title: StackTitle) => void
  setSelectedStack: (titles: StackTitle[]) => void
  clearSelectedStack: () => void

  answers: Record<string, QuizAnswer>
  answerQuestion: (questionId: string, selectedIndex: number) => void
  clearAnswers: () => void

  hasHydrated: boolean
  setHasHydrated: (state: boolean) => void
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      selectedStack: [],

      toggleStack: (title) =>
        set((state) => ({
          selectedStack: state.selectedStack.includes(title)
            ? state.selectedStack.filter((t) => t !== title)
            : [...state.selectedStack, title],
        })),

      setSelectedStack: (titles) => set({ selectedStack: titles }),

      clearSelectedStack: () => set({ selectedStack: [] }),

      answers: {},

      answerQuestion: (questionId, selectedIndex) =>
        set((state) =>
          state.answers[questionId]
            ? state
            : {
                answers: {
                  ...state.answers,
                  [questionId]: { questionId, selectedIndex },
                },
              }
        ),

      clearAnswers: () => set({ answers: {} }),

      hasHydrated: false,

      setHasHydrated: (state) => set({ hasHydrated: state }),
    }),
    {
      name: "quiz-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        selectedStack: state.selectedStack,
        answers: state.answers,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    }
  )
)
