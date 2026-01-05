import { Header } from "@/components/header"
import { PathwaysPage } from "@/components/pathways/pathways-page"
import { Footer } from "@/components/footer"

export default function Pathways() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <PathwaysPage />
      <Footer />
    </main>
  )
}
