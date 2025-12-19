"use client"

import { Button } from "@/components/ui/button"

interface ExamNavigationProps {
  currentQuestion: number
  totalQuestions: number
  onPrevious: () => void
  onNext: () => void
  onFinish: () => void
  canGoPrevious: boolean
  isLastQuestion: boolean
}

export function ExamNavigation({
  currentQuestion,
  totalQuestions,
  onPrevious,
  onNext,
  onFinish,
  canGoPrevious,
  isLastQuestion,
}: ExamNavigationProps) {
  return (
    <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
      <Button
        onClick={onPrevious}
        disabled={!canGoPrevious}
        variant="outline"
        className="border-border bg-transparent hover:bg-accent disabled:opacity-50"
      >
        Anterior
      </Button>
      <div className="text-sm text-muted-foreground">
        Pregunta {currentQuestion + 1} de {totalQuestions}
      </div>
      {!isLastQuestion ? (
        <Button onClick={onNext} className="bg-primary text-primary-foreground hover:bg-primary/90">
          Siguiente
        </Button>
      ) : (
        <Button
          onClick={onFinish}
          className="bg-green-600 text-white hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700"
        >
          Finalizar Examen
        </Button>
      )}
    </div>
  )
}
