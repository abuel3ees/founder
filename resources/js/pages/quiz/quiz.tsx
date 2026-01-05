import { Header } from "@/components/header"
import { QuizComponent } from "@/components/quiz/quiz-component"
import { Footer } from "@/components/footer"

export default function QuizPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <QuizComponent />
      <Footer />
    </main>
  )
}
