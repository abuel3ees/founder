"use client"

import { Link } from "@inertiajs/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, Share2, Target, Lightbulb, BookOpen } from "lucide-react"

interface QuizResultsProps {
  traits: string[]
}

const careerMatches = [
  {
    title: "Software Engineer",
    match: 95,
    traits: ["analytical", "technical", "problem-solving"],
    description: "Build applications and systems that power modern technology.",
    salary: "$80K - $150K",
    subjects: ["Computer Science", "Mathematics", "Physics"],
  },
  {
    title: "Data Scientist",
    match: 88,
    traits: ["analytical", "curious", "technical"],
    description: "Transform data into insights that drive business decisions.",
    salary: "$90K - $140K",
    subjects: ["Statistics", "Mathematics", "Computer Science"],
  },
  {
    title: "UX Designer",
    match: 82,
    traits: ["creative", "empathetic", "analytical"],
    description: "Design intuitive digital experiences that users love.",
    salary: "$70K - $120K",
    subjects: ["Design", "Psychology", "Computer Science"],
  },
]

export function QuizResults({ traits }: QuizResultsProps) {
  // Count trait frequency
  const traitCounts = traits.reduce(
    (acc, trait) => {
      acc[trait] = (acc[trait] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  // Get top traits
  const topTraits = Object.entries(traitCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([trait]) => trait)

  return (
    <section className="min-h-screen pt-24 pb-16 px-4">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
            <Target className="h-4 w-4" />
            Your Results Are Ready
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Your Career Profile</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Based on your answers, we've identified your key strengths and matched them with careers where you're most
            likely to thrive.
          </p>
        </div>

        {/* Strengths */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Lightbulb className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Your Top Strengths</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {topTraits.map((trait) => (
              <Badge
                key={trait}
                variant="secondary"
                className="px-4 py-2 text-sm capitalize bg-primary/10 text-primary border-0"
              >
                {trait.replace("-", " ")}
              </Badge>
            ))}
          </div>
        </div>

        {/* Career Matches */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Target className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Top Career Matches</h2>
          </div>
          <div className="space-y-4">
            {careerMatches.map((career, index) => (
              <div
                key={career.title}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-primary/30">#{index + 1}</span>
                      <h3 className="text-xl font-semibold text-foreground">{career.title}</h3>
                    </div>
                    <p className="text-muted-foreground mb-4">{career.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {career.traits.map((trait) => (
                        <Badge key={trait} variant="outline" className="text-xs capitalize">
                          {trait}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <span className="text-muted-foreground">
                        <span className="text-foreground font-medium">{career.salary}</span> /year
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative h-20 w-20">
                      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-border"
                        />
                        <path
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeDasharray={`${career.match}, 100`}
                          className="text-primary"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-foreground">{career.match}%</span>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">Match</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Subjects */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Recommended Subjects</h2>
          </div>
          <p className="text-muted-foreground mb-4">Focus on these subjects to prepare for your top career matches:</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {["Mathematics", "Computer Science", "Statistics", "Physics", "Design", "Psychology"].map((subject) => (
              <div key={subject} className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-foreground">{subject}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/pathways">
              Explore Career Pathways
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg">
            <Download className="mr-2 h-4 w-4" />
            Download Results
          </Button>
          <Button variant="outline" size="lg">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </div>
      </div>
    </section>
  )
}
