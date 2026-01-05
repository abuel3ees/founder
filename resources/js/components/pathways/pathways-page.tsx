"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, Clock, DollarSign, Check, MapPin } from "lucide-react"

const pathways = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    duration: "4-6 years",
    salary: "$80K - $150K",
    description: "Build the technology that powers the modern world.",
    steps: [
      {
        title: "High School",
        duration: "4 years",
        items: [
          "Focus on Math (Algebra, Calculus)",
          "Take Computer Science if available",
          "Learn basic programming online",
          "Join coding clubs or competitions",
        ],
      },
      {
        title: "Bachelor's Degree",
        duration: "4 years",
        items: [
          "Computer Science or Software Engineering",
          "Data Structures & Algorithms",
          "Build personal projects",
          "Complete internships",
        ],
      },
      {
        title: "Entry Level Job",
        duration: "1-2 years",
        items: [
          "Junior Software Developer",
          "Learn from senior engineers",
          "Master your tech stack",
          "Contribute to team projects",
        ],
      },
      {
        title: "Career Growth",
        duration: "Ongoing",
        items: [
          "Senior Engineer → Tech Lead",
          "Specialize or generalize",
          "Consider management path",
          "Continuous learning",
        ],
      },
    ],
  },
  {
    id: "nurse",
    title: "Registered Nurse",
    duration: "4-5 years",
    salary: "$60K - $90K",
    description: "Make a difference in people's lives through healthcare.",
    steps: [
      {
        title: "High School",
        duration: "4 years",
        items: [
          "Biology and Chemistry",
          "Health Sciences courses",
          "Volunteer at hospitals",
          "First Aid certification",
        ],
      },
      {
        title: "Nursing Program",
        duration: "4 years",
        items: [
          "Bachelor of Science in Nursing (BSN)",
          "Clinical rotations",
          "Anatomy & Physiology",
          "Patient care fundamentals",
        ],
      },
      {
        title: "Licensing",
        duration: "3-6 months",
        items: ["Pass NCLEX-RN exam", "State nursing license", "BLS/ACLS certification", "Specialty certifications"],
      },
      {
        title: "Career Growth",
        duration: "Ongoing",
        items: [
          "Specialize in area of interest",
          "Advanced Practice Nurse",
          "Management opportunities",
          "Further education options",
        ],
      },
    ],
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    duration: "5-7 years",
    salary: "$90K - $140K",
    description: "Turn data into insights that shape business decisions.",
    steps: [
      {
        title: "High School",
        duration: "4 years",
        items: ["Advanced Mathematics", "Statistics if available", "Computer Science basics", "Learn Python or R"],
      },
      {
        title: "Bachelor's Degree",
        duration: "4 years",
        items: [
          "Computer Science, Statistics, or Math",
          "Programming fundamentals",
          "Linear Algebra & Calculus",
          "Database management",
        ],
      },
      {
        title: "Master's Degree",
        duration: "2 years",
        items: [
          "Data Science or Machine Learning",
          "Advanced statistics",
          "Real-world projects",
          "Industry connections",
        ],
      },
      {
        title: "Career Growth",
        duration: "Ongoing",
        items: ["Senior Data Scientist", "ML Engineer path", "Lead/Manager roles", "Research opportunities"],
      },
    ],
  },
]

export function PathwaysPage() {
  const [selectedPathway, setSelectedPathway] = useState(pathways[0])

  return (
    <section className="pt-24 pb-16">
      {/* Hero */}
      <div className="bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <MapPin className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-widest">Career Pathways</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Your Roadmap to Success</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Follow step-by-step guides from high school to your dream career. Each pathway shows exactly what subjects,
            degrees, and experiences you need.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Pathway Selection */}
          <aside className="lg:w-80">
            <div className="bg-card border border-border rounded-xl p-4 sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Select a Pathway</h3>
              <div className="space-y-2">
                {pathways.map((pathway) => (
                  <button
                    key={pathway.id}
                    onClick={() => setSelectedPathway(pathway)}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedPathway.id === pathway.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-background border border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium mb-1">{pathway.title}</div>
                    <div className="flex items-center gap-4 text-xs opacity-80">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {pathway.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        {pathway.salary.split(" - ")[0]}+
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content - Pathway Details */}
          <div className="flex-1">
            {/* Pathway Header */}
            <div className="bg-card border border-border rounded-xl p-6 md:p-8 mb-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <Badge className="mb-2">Featured Pathway</Badge>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{selectedPathway.title}</h2>
                  <p className="text-muted-foreground">{selectedPathway.description}</p>
                </div>
                <div className="flex gap-4">
                  <div className="text-center px-4 py-2 rounded-lg bg-background border border-border">
                    <Clock className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="text-sm font-medium text-foreground">{selectedPathway.duration}</div>
                    <div className="text-xs text-muted-foreground">Total Time</div>
                  </div>
                  <div className="text-center px-4 py-2 rounded-lg bg-background border border-border">
                    <DollarSign className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="text-sm font-medium text-foreground">{selectedPathway.salary.split(" - ")[0]}+</div>
                    <div className="text-xs text-muted-foreground">Starting</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              {selectedPathway.steps.map((step, index) => (
                <div key={index} className="relative">
                  {index < selectedPathway.steps.length - 1 && (
                    <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-border" />
                  )}
                  <div className="flex gap-6">
                    <div className="relative z-10">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1 bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                        <Badge variant="outline">
                          <Clock className="h-3 w-3 mr-1" />
                          {step.duration}
                        </Badge>
                      </div>
                      <ul className="space-y-3">
                        {step.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3 text-muted-foreground">
                            <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">Ready to start your journey as a {selectedPathway.title}?</p>
              <Button size="lg">
                Take the Quiz to Confirm Your Match
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
