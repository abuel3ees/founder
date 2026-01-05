import { useState } from "react"
import { cn } from "@/lib/utils"

const features = [
  {
    id: "discover",
    label: "01",
    title: "know yourself better",
    description:
      "Quick questions that actually reveal something. Not another boring personality test—real insights about how you think, what excites you, and where you thrive.",
    visual: "discover",
  },
  {
    id: "match",
    label: "02",
    title: "see what fits",
    description:
      "500+ careers matched to your actual profile. We show you the ones that make sense—not just what's trending or what pays well.",
    visual: "match",
  },
  {
    id: "plan",
    label: "03",
    title: "get the roadmap",
    description:
      "Every career comes with a clear path. What subjects matter, what skills to build, what steps to take. No more guessing.",
    visual: "plan",
  },
]

export function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState("discover")

  return (
    <section className="py-32 bg-card relative overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 noise opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-20">
          <span className="text-sm text-primary font-mono mb-4 block">how it works</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground tracking-tight max-w-2xl leading-tight">
            three steps to
            <span className="font-serif italic text-primary"> actually </span>
            figuring it out
          </h2>
        </div>

        {/* Interactive feature cards */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Feature list */}
          <div className="space-y-2">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={cn(
                  "w-full text-left p-6 rounded-2xl transition-all duration-300 group",
                  activeFeature === feature.id ? "bg-secondary/80" : "hover:bg-secondary/40",
                )}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      "font-mono text-sm transition-colors",
                      activeFeature === feature.id ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {feature.label}
                  </span>
                  <div className="flex-1">
                    <h3
                      className={cn(
                        "text-xl font-medium mb-2 transition-colors",
                        activeFeature === feature.id ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className={cn(
                        "text-sm leading-relaxed transition-all duration-300",
                        activeFeature === feature.id
                          ? "text-muted-foreground opacity-100 max-h-24"
                          : "opacity-0 max-h-0 overflow-hidden",
                      )}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Visual */}
          <div className="relative aspect-square lg:aspect-auto lg:h-[500px] rounded-3xl bg-secondary/50 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              {activeFeature === "discover" && (
                <div className="text-center p-8 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {["creative", "analytical", "social", "independent"].map((trait, i) => (
                      <div
                        key={trait}
                        className={cn(
                          "px-4 py-3 rounded-xl text-sm font-medium transition-all",
                          i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                        )}
                      >
                        {trait}
                      </div>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm">your profile emerges</p>
                </div>
              )}
              {activeFeature === "match" && (
                <div className="p-8 space-y-3 w-full animate-in fade-in duration-500">
                  {[
                    { name: "UX Designer", match: 94 },
                    { name: "Product Manager", match: 87 },
                    { name: "Data Analyst", match: 82 },
                  ].map((career) => (
                    <div key={career.name} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/80">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{career.name}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-primary font-mono">{career.match}%</span>
                        <span className="text-muted-foreground text-sm ml-1">match</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {activeFeature === "plan" && (
                <div className="p-8 animate-in fade-in duration-500">
                  <div className="space-y-4">
                    {["high school", "university", "first job", "growth"].map((step, i) => (
                      <div key={step} className="flex items-center gap-4">
                        <div
                          className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono",
                            i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                          )}
                        >
                          {i + 1}
                        </div>
                        <span className={cn(i === 0 ? "text-foreground" : "text-muted-foreground")}>{step}</span>
                        {i < 3 && <div className="flex-1 h-px bg-border" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
