import { Header } from "@/components/header"
import { CareersPage } from "@/components/careers/careers-page"
import { Footer } from "@/components/footer"

export default function Careers() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <CareersPage />
      <Footer />
    </main>
  )
}
