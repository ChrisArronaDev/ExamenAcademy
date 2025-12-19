"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { ExamHeader } from "@/components/exam-header"
import { ExamIntro } from "@/components/exam-intro"
import { ExamQuestion } from "@/components/exam-question"
import { ExamNavigation } from "@/components/exam-navigation"
import { ThemeToggle } from "@/components/theme-toggle"

interface Question {
  id: number
  question: string
  options: { id: string; text: string }[]
}

const examQuestions: Question[] = [
  {
    id: 1,
    question: '¿En qué década se originó el término "lavado" de dinero?',
    options: [
      { id: "A", text: "1910" },
      { id: "B", text: "1920" },
      { id: "C", text: "1930" },
      { id: "D", text: "1940" },
    ],
  },
  {
    id: 2,
    question: "¿Cuál es el objetivo principal de las políticas PLD?",
    options: [
      { id: "A", text: "Aumentar las ganancias empresariales" },
      { id: "B", text: "Prevenir el lavado de dinero y financiamiento al terrorismo" },
      { id: "C", text: "Reducir costos operativos" },
      { id: "D", text: "Mejorar la atención al cliente" },
    ],
  },
  {
    id: 3,
    question: '¿Qué significa "KYC" en el contexto de PLD?',
    options: [
      { id: "A", text: "Keep Your Cash" },
      { id: "B", text: "Know Your Client" },
      { id: "C", text: "Key Year Compliance" },
      { id: "D", text: "Know Your Company" },
    ],
  },
]

const PASSING_SCORE = 80
const INITIAL_ATTEMPTS = 3

export default function ExamPage() {
  const [examStarted, setExamStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [attemptsRemaining] = useState(INITIAL_ATTEMPTS)

  const handleStartExam = () => {
    setExamStarted(true)
  }

  const handleAnswerSelect = (answerId: string) => {
    setAnswers({ ...answers, [examQuestions[currentQuestion].id]: answerId })
  }

  const handleNext = () => {
    if (currentQuestion < examQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleFinish = () => {
    alert("Examen finalizado")
  }

  const progress = ((currentQuestion + 1) / examQuestions.length) * 100
  const question = examQuestions[currentQuestion]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed right-6 top-6 z-50">
        <ThemeToggle />
      </div>

      <div className="mx-auto max-w-5xl px-6 py-8 md:py-12">
        {!examStarted ? (
          <>
            <ExamHeader title="Evaluación Curso Anual PLD" subtitle="Capítulo: Refuerzo Anual PLD" />
            <ExamIntro
              totalQuestions={examQuestions.length}
              passingScore={PASSING_SCORE}
              attemptsRemaining={attemptsRemaining}
              onStartExam={handleStartExam}
            />
          </>
        ) : (
          <>
            <ExamHeader
              title="Evaluación Curso Anual PLD"
              subtitle="Capítulo: Refuerzo Anual PLD"
              currentQuestion={currentQuestion + 1}
              totalQuestions={examQuestions.length}
            />

            {/* Progress Bar */}
            <Progress value={progress} className="mb-8 h-2" />

            <ExamQuestion
              questionNumber={currentQuestion + 1}
              question={question.question}
              options={question.options}
              selectedAnswer={answers[question.id]}
              onAnswerSelect={handleAnswerSelect}
              passingScore={PASSING_SCORE}
            />

            <ExamNavigation
              currentQuestion={currentQuestion}
              totalQuestions={examQuestions.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onFinish={handleFinish}
              canGoPrevious={currentQuestion > 0}
              isLastQuestion={currentQuestion === examQuestions.length - 1}
            />
          </>
        )}
      </div>
    </div>
  )
}
