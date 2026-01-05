"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ArrowUpRight } from "lucide-react"
import { Link } from "@inertiajs/react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "all" },
  { id: "tech", label: "tech" },
  { id: "health", label: "health" },
  { id: "creative", label: "creative" },
  { id: "business", label: "business" },
  { id: "science", label: "science" },
]

const careers = [
  {
    title: "Software Engineer",
    category: "tech",
    vibe: "build things that matter",
    salary: "$80-150K",
    growth: "high",
  },
  {
    title: "UX Designer",
    category: "creative",
    vibe: "make tech feel human",
    salary: "$70-120K",
    growth: "high",
  },
  {
    title: "Data Scientist",
    category: "tech",
    vibe: "find stories in numbers",
    salary: "$90-140K",
    growth: "very high",
  },
  {
    title: "Nurse Practitioner",
    category: "health",
    vibe: "heal and connect",
    salary: "$90-130K",
    growth: "very high",
  },
  {
    title: "Product Manager",
    category: "business",
    vibe: "connect ideas to reality",
    salary: "$100-160K",
    growth: "high",
  },
  {
    title: "Environmental Scientist",
    category: "science",
    vibe: "protect the planet",
    salary: "$60-100K",
    growth: "moderate",
  },
]

export function CareerExplorer() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCareers = careers.filter((career) => {
    const matchesCategory = activeCategory === "all" || career.category === activeCategory
    const matchesSearch = career.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="py-32 bg-background relative">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <span className="text-sm text-primary font-mono mb-4 block">explore</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground tracking-tight leading-tight">
              500+ careers,
              <br />
              <span className="font-serif italic text-muted-foreground">zero fluff</span>
            </h2>
          </div>

          {/* Search */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="search careers..."
              className="pl-11 rounded-full bg-secondary border-0 h-11"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-5 py-2 rounded-full text-sm transition-all",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Career cards - asymmetric grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCareers.map((career, i) => (
            <Link
              key={career.title}
              href={`/careers/${career.title.toLowerCase().replace(/\s+/g, "-")}`}
              className={cn(
                "group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300",
                i === 0 && "lg:col-span-2 lg:row-span-2",
              )}
            >
              <div className={cn("flex flex-col h-full", i === 0 ? "justify-between min-h-[300px]" : "")}>
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs font-mono text-primary px-2 py-1 rounded-full bg-primary/10">
                      {career.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3
                    className={cn(
                      "font-medium text-foreground mb-2 group-hover:text-primary transition-colors",
                      i === 0 ? "text-2xl" : "text-lg",
                    )}
                  >
                    {career.title}
                  </h3>
                  <p className="text-sm text-muted-foreground italic">"{career.vibe}"</p>
                </div>

                <div className="flex items-center gap-4 mt-6 pt-4 border-t border-border">
                  <span className="text-sm text-foreground">{career.salary}</span>
                  <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-secondary">
                    {career.growth} growth
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="rounded-full px-8 bg-transparent" asChild>
            <Link href="/careers">
              view all 500+ careers
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
