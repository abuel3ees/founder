import { useRef } from "react"

const steps = [
  {
    number: "01",
    title: "answer honestly",
    description:
      "10 minutes. No right or wrong answers. Just you being real about what you like, how you think, and what matters to you.",
    video: "https://www.pexels.com/download/video/27601317/",
  },
  {
    number: "02",
    title: "see what clicks",
    description:
      "We crunch the data and show you careers that actually match your profile. Not random suggestions—real fits.",
    video: "https://www.pexels.com/download/video/5647308/",
  },
  {
    number: "03",
    title: "pick your path",
    description:
      "Dive into any career. See the subjects, the skills, the timeline. Know exactly what it takes to get there.",
    video: "https://www.pexels.com/download/video/5198161/",
  },
]

export function HowItWorks() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  return (
    <section className="py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-24">
          <span className="text-sm text-primary font-mono mb-4 block">the process</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground tracking-tight max-w-xl leading-tight">
            simple enough that you'll
            <span className="font-serif italic text-primary"> actually </span>
            do it
          </h2>
        </div>

        {/* Steps */}
        <div className="space-y-32">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-12 lg:gap-20`}
            >
              {/* Video */}
              <div className="flex-1 w-full">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-secondary">
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el
                    }}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-70"
                  >
                    <source src={step.video} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />

                  {/* Step number overlay */}
                  <div className="absolute bottom-6 left-6">
                    <span className="text-6xl font-serif italic text-primary/30">{step.number}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 lg:max-w-md">
                <span className="text-sm font-mono text-primary mb-4 block">step {step.number}</span>
                <h3 className="text-2xl sm:text-3xl font-medium text-foreground mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
