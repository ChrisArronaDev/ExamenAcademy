"use client"

import { Card } from "@/components/ui/card"

interface QuestionOption {
  id: string
  text: string
}

interface ExamQuestionProps {
  questionNumber: number
  question: string
  options: QuestionOption[]
  selectedAnswer?: string
  onAnswerSelect: (answerId: string) => void
  passingScore: number
}

export function ExamQuestion({
  questionNumber,
  question,
  options,
  selectedAnswer,
  onAnswerSelect,
  passingScore,
}: ExamQuestionProps) {
  return (
    <Card className="border-border bg-card p-6 shadow-xl md:p-8">

      {/* Question */}
      <div className="mb-8">
        <div className="mb-4 inline-block rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
          Opción Múltiple
        </div>
        <h2 className="mb-6 text-lg font-medium text-foreground md:text-xl">
          {questionNumber}. {question}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => onAnswerSelect(option.id)}
              className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                selectedAnswer === option.id
                  ? "border-primary bg-primary/20"
                  : "border-border bg-secondary/30 hover:border-border/70 hover:bg-secondary/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    selectedAnswer === option.id ? "border-primary bg-primary" : "border-muted-foreground/50"
                  }`}
                >
                  {selectedAnswer === option.id && <div className="h-2 w-2 rounded-full bg-primary-foreground" />}
                </div>
                <span className="text-foreground">
                  <strong className="text-foreground">{option.id}.</strong> {option.text}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}
