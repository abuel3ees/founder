import { Link } from "@inertiajs/react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />

      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-foreground tracking-tight leading-[1.1] mb-8">
          ready to
          <br />
          <span className="font-serif italic text-primary">figure it out?</span>
        </h2>

        <p className="text-lg text-muted-foreground max-w-lg mx-auto mb-12 leading-relaxed">
          10 minutes. Free. No sign-up required to start.
          <br />
          Just answers—finally.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="rounded-full px-10 text-base h-14 group" asChild>
            <Link href="/quiz">
              take the quiz
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* Trust line */}
        <p className="mt-16 text-sm text-muted-foreground">
          joined by <span className="text-foreground">50,000+</span> students who stopped guessing
        </p>
      </div>
    </section>
  )
}
