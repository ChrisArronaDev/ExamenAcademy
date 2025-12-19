import { BookOpen } from "lucide-react"

interface ExamHeaderProps {
  title: string
  subtitle: string
  currentQuestion?: number
  totalQuestions?: number
}

export function ExamHeader({ title, subtitle, currentQuestion, totalQuestions }: ExamHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary md:h-14 md:w-14">
          <BookOpen className="h-6 w-6 text-primary-foreground md:h-7 md:w-7" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground md:text-3xl">{title}</h1>
          <p className="text-sm text-muted-foreground md:text-base">{subtitle}</p>
        </div>
      </div>
      {currentQuestion !== undefined && totalQuestions !== undefined && (
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Progreso</div>
          <div className="text-lg font-semibold text-foreground">
            {currentQuestion} / {totalQuestions}
          </div>
        </div>
      )}
    </div>
  )
}
