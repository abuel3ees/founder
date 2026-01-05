"use client"

const testimonials = [
  {
    quote: "I was so lost. Now I'm studying computer science and actually excited about it. This thing works.",
    name: "Sarah",
    age: "17",
  },
  {
    quote: "My parents wanted doctor. I wanted art. Figured showed us UX design. Everyone's happy now.",
    name: "Marcus",
    age: "18",
  },
  {
    quote: "Took the quiz as a joke. Ended up discovering biomedical engineering exists. Now that's my major.",
    name: "Priya",
    age: "16",
  },
  {
    quote: "Finally stopped feeling anxious about 'the future'. Knowing my options made everything less scary.",
    name: "James",
    age: "17",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Marquee background text */}
      <div className="absolute inset-0 flex items-center overflow-hidden opacity-[0.02] pointer-events-none">
        <div className="whitespace-nowrap animate-marquee text-[20vw] font-serif italic text-foreground">
          real students • real clarity • real students • real clarity •
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-20 text-center">
          <span className="text-sm text-primary font-mono mb-4 block">from students like you</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground tracking-tight leading-tight">
            they figured it out.
            <br />
            <span className="font-serif italic text-muted-foreground">so can you.</span>
          </h2>
        </div>

        {/* Testimonials grid - asymmetric */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.name}
              className={`p-8 rounded-3xl bg-card border border-border ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <p className={`text-foreground leading-relaxed mb-6 ${i === 0 ? "text-2xl" : "text-lg"}`}>
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <span className="font-serif italic text-primary">{testimonial.name[0]}</span>
                </div>
                <div>
                  <p className="text-foreground font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.age} years old</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
