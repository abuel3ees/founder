import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react"
import { QuizResults } from "./quiz-results"

const questions = [
  {
    id: 1,
    question: "When working on a project, what do you enjoy most?",
    options: [
      { text: "Solving complex problems and puzzles", traits: ["analytical", "technical"] },
      { text: "Collaborating and leading a team", traits: ["leadership", "social"] },
      { text: "Creating something visually appealing", traits: ["creative", "artistic"] },
      { text: "Organizing and planning every detail", traits: ["organized", "detail-oriented"] },
    ],
  },
  {
    id: 2,
    question: "Which subject do you find yourself naturally drawn to?",
    options: [
      { text: "Math and Science", traits: ["analytical", "technical"] },
      { text: "Languages and Literature", traits: ["communication", "creative"] },
      { text: "Art and Music", traits: ["artistic", "creative"] },
      { text: "History and Social Studies", traits: ["research", "social"] },
    ],
  },
  {
    id: 3,
    question: "How do you prefer to spend your free time?",
    options: [
      { text: "Building or fixing things", traits: ["hands-on", "technical"] },
      { text: "Reading or writing", traits: ["research", "communication"] },
      { text: "Socializing with friends", traits: ["social", "leadership"] },
      { text: "Learning new skills online", traits: ["curious", "self-motivated"] },
    ],
  },
  {
    id: 4,
    question: "What type of work environment appeals to you most?",
    options: [
      { text: "A quiet office where I can focus", traits: ["independent", "analytical"] },
      { text: "A busy, social workplace", traits: ["social", "teamwork"] },
      { text: "Outdoors or constantly changing locations", traits: ["adventurous", "flexible"] },
      { text: "A creative studio or workshop", traits: ["creative", "hands-on"] },
    ],
  },
  {
    id: 5,
    question: "When faced with a difficult decision, you typically:",
    options: [
      { text: "Analyze all the data and facts", traits: ["analytical", "detail-oriented"] },
      { text: "Trust your gut feeling", traits: ["intuitive", "creative"] },
      { text: "Ask others for their opinions", traits: ["collaborative", "social"] },
      { text: "Make a quick decision and adapt", traits: ["decisive", "flexible"] },
    ],
  },
  {
    id: 6,
    question: "Which of these achievements would make you most proud?",
    options: [
      { text: "Inventing something that helps people", traits: ["innovative", "technical"] },
      { text: "Leading a successful team project", traits: ["leadership", "organizational"] },
      { text: "Creating art that inspires others", traits: ["creative", "artistic"] },
      { text: "Helping someone overcome a challenge", traits: ["empathetic", "social"] },
    ],
  },
  {
    id: 7,
    question: "How do you handle stressful situations?",
    options: [
      { text: "Break the problem into smaller parts", traits: ["analytical", "organized"] },
      { text: "Stay calm and adapt to changes", traits: ["resilient", "flexible"] },
      { text: "Seek support from others", traits: ["collaborative", "social"] },
      { text: "Channel it into creative energy", traits: ["creative", "passionate"] },
    ],
  },
  {
    id: 8,
    question: "What motivates you most in your work?",
    options: [
      { text: "Financial stability and growth", traits: ["practical", "ambitious"] },
      { text: "Making a positive impact", traits: ["purpose-driven", "empathetic"] },
      { text: "Learning and personal growth", traits: ["curious", "self-motivated"] },
      { text: "Recognition and achievement", traits: ["ambitious", "competitive"] },
    ],
  },
]

export function QuizComponent() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [selectedTraits, setSelectedTraits] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswer = (optionIndex: number, traits: string[]) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex })
    setSelectedTraits([...selectedTraits, ...traits])
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  if (showResults) {
    return <QuizResults traits={selectedTraits} />
  }

  const question = questions[currentQuestion]
  const hasAnswered = answers[currentQuestion] !== undefined

  return (
    <section className="min-h-screen pt-24 pb-16 px-4">
      <div className="mx-auto max-w-3xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
          <div className="flex items-center gap-2 text-primary mb-6">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium">Discover Your Strengths</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-balance">{question.question}</h2>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index, option.traits)}
                className={`w-full text-left p-4 md:p-5 rounded-xl border transition-all duration-200 ${
                  answers[currentQuestion] === index
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-background hover:border-primary/50 text-foreground"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors ${
                      answers[currentQuestion] === index
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/30 text-muted-foreground"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-base md:text-lg">{option.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          <Button onClick={handleNext} disabled={!hasAnswered}>
            {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
