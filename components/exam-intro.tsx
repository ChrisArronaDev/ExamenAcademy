"use client"

import { AlertCircle, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ExamIntroProps {
  totalQuestions: number
  passingScore: number
  attemptsRemaining: number
  onStartExam: () => void
}

export function ExamIntro({ totalQuestions, passingScore, attemptsRemaining, onStartExam }: ExamIntroProps) {
  return (
    <Card className="border-border bg-card p-6 shadow-xl md:p-8">
      <div className="space-y-6 md:space-y-8">
        {/* Welcome Message */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">Estás a punto de comenzar tu evaluación</h2>
          <p className="text-base text-muted-foreground md:text-lg">
            Por favor lee cuidadosamente las siguientes instrucciones antes de iniciar.
          </p>
        </div>

        {/* Exam Rules */}
        <div className="rounded-lg border border-border bg-secondary/30 p-6">
          <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-foreground">
            <AlertCircle className="h-5 w-5 text-primary" />
            Reglas del examen
          </h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-500" />
              <span>
                Necesitas al menos <strong className="text-foreground">{passingScore}%</strong> para aprobar
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-500" />
              <span>
                Dispones de un intento inicial y hasta <strong className="text-foreground">2 reintentos</strong> si no
                alcanzas la calificación solicitada
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-500" />
              <span>
                El examen consta de <strong className="text-foreground">{totalQuestions} preguntas</strong>
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600 dark:text-yellow-500" />
              <span>
                Tiempo estimado: <strong className="text-foreground">15 minutos</strong>
              </span>
            </li>
          </ul>
        </div>

        {/* Attempts Info */}
        <div className="rounded-lg border border-primary/50 bg-primary/10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="mb-1 font-semibold text-foreground">Intentos disponibles</h4>
              <p className="text-sm text-muted-foreground">
                Tienes {attemptsRemaining} intentos restantes para este examen
              </p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              {attemptsRemaining}
            </div>
          </div>
        </div>


        {/* Start Button */}
        <div className="flex justify-center pt-4">
          <Button
            onClick={onStartExam}
            size="lg"
            className="h-12 w-full max-w-md bg-primary px-8 text-base font-semibold text-primary-foreground hover:bg-primary/90 md:h-14 md:text-lg"
          >
            Comenzar Examen
          </Button>
        </div>
      </div>
    </Card>
  )
}
