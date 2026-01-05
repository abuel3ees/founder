import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, TrendingUp, DollarSign, GraduationCap, ArrowRight, Briefcase } from "lucide-react"
import { Link } from "@inertiajs/react"

const categories = [
  { name: "All", count: 500 },
  { name: "Technology", count: 85 },
  { name: "Healthcare", count: 72 },
  { name: "Business", count: 68 },
  { name: "Creative", count: 54 },
  { name: "Science", count: 48 },
  { name: "Education", count: 42 },
  { name: "Trades", count: 38 },
  { name: "Law", count: 32 },
]

const careers = [
  {
    title: "Software Engineer",
    category: "Technology",
    salary: "$80K - $150K",
    growth: "22%",
    education: "Bachelor's Degree",
    description: "Design, develop, and maintain software applications and systems.",
    skills: ["Programming", "Problem Solving", "Teamwork"],
    demand: "Very High",
  },
  {
    title: "Registered Nurse",
    category: "Healthcare",
    salary: "$60K - $90K",
    growth: "15%",
    education: "Bachelor's Degree",
    description: "Provide patient care in hospitals and healthcare facilities.",
    skills: ["Patient Care", "Communication", "Critical Thinking"],
    demand: "Very High",
  },
  {
    title: "Data Scientist",
    category: "Technology",
    salary: "$90K - $140K",
    growth: "36%",
    education: "Master's Degree",
    description: "Analyze complex data to help organizations make better decisions.",
    skills: ["Statistics", "Machine Learning", "Python"],
    demand: "Very High",
  },
  {
    title: "UX Designer",
    category: "Creative",
    salary: "$70K - $120K",
    growth: "13%",
    education: "Bachelor's Degree",
    description: "Create user-friendly digital experiences and interfaces.",
    skills: ["Design Thinking", "Prototyping", "User Research"],
    demand: "High",
  },
  {
    title: "Financial Analyst",
    category: "Business",
    salary: "$65K - $100K",
    growth: "9%",
    education: "Bachelor's Degree",
    description: "Evaluate financial data and provide investment guidance.",
    skills: ["Financial Modeling", "Excel", "Analysis"],
    demand: "Moderate",
  },
  {
    title: "Biomedical Engineer",
    category: "Science",
    salary: "$70K - $110K",
    growth: "10%",
    education: "Bachelor's Degree",
    description: "Develop medical devices and healthcare technologies.",
    skills: ["Engineering", "Biology", "Problem Solving"],
    demand: "High",
  },
  {
    title: "Physical Therapist",
    category: "Healthcare",
    salary: "$70K - $100K",
    growth: "18%",
    education: "Doctoral Degree",
    description: "Help patients recover from injuries and improve mobility.",
    skills: ["Patient Care", "Anatomy", "Rehabilitation"],
    demand: "High",
  },
  {
    title: "Marketing Manager",
    category: "Business",
    salary: "$65K - $130K",
    growth: "10%",
    education: "Bachelor's Degree",
    description: "Plan and execute marketing campaigns for organizations.",
    skills: ["Strategy", "Analytics", "Communication"],
    demand: "Moderate",
  },
  {
    title: "Graphic Designer",
    category: "Creative",
    salary: "$45K - $80K",
    growth: "3%",
    education: "Bachelor's Degree",
    description: "Create visual content for print and digital media.",
    skills: ["Adobe Creative Suite", "Typography", "Creativity"],
    demand: "Moderate",
  },
  {
    title: "Elementary Teacher",
    category: "Education",
    salary: "$45K - $65K",
    growth: "4%",
    education: "Bachelor's Degree",
    description: "Educate young students in fundamental subjects.",
    skills: ["Communication", "Patience", "Organization"],
    demand: "Moderate",
  },
  {
    title: "Electrician",
    category: "Trades",
    salary: "$50K - $80K",
    growth: "9%",
    education: "Trade Certificate",
    description: "Install and maintain electrical systems in buildings.",
    skills: ["Technical Skills", "Problem Solving", "Safety"],
    demand: "High",
  },
  {
    title: "Lawyer",
    category: "Law",
    salary: "$80K - $180K",
    growth: "9%",
    education: "Doctoral Degree",
    description: "Represent clients in legal matters and provide counsel.",
    skills: ["Research", "Communication", "Critical Thinking"],
    demand: "Moderate",
  },
]

export function CareersPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const filteredCareers = careers.filter((career) => {
    const matchesCategory = activeCategory === "All" || career.category === activeCategory
    const matchesSearch =
      career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      career.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      career.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <section className="pt-24 pb-16">
      {/* Hero */}
      <div className="bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Briefcase className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-widest">Career Explorer</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Explore 500+ Career Paths</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse detailed career profiles with salary information, job outlook, required education, and growth
            opportunities.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search careers, skills, or keywords..."
              className="pl-10 bg-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="md:w-auto">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className={`lg:w-64 ${showFilters ? "block" : "hidden lg:block"}`}>
            <div className="bg-card border border-border rounded-xl p-4 sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Categories</h3>
              <div className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setActiveCategory(category.name)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeCategory === category.name
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <span>{category.name}</span>
                    <span className="text-xs opacity-70">{category.count}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Career Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing <span className="text-foreground font-medium">{filteredCareers.length}</span> careers
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredCareers.map((career) => (
                <div
                  key={career.title}
                  className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {career.title}
                      </h3>
                      <Badge variant="secondary" className="mt-1">
                        {career.category}
                      </Badge>
                    </div>
                    <Badge
                      variant={
                        career.demand === "Very High" ? "default" : career.demand === "High" ? "secondary" : "outline"
                      }
                      className={career.demand === "Very High" ? "bg-primary/20 text-primary border-0" : ""}
                    >
                      {career.demand}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{career.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {career.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                    <div className="text-center">
                      <DollarSign className="h-4 w-4 text-primary mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">Salary</div>
                      <div className="text-sm font-medium text-foreground">{career.salary.split(" - ")[0]}+</div>
                    </div>
                    <div className="text-center">
                      <TrendingUp className="h-4 w-4 text-primary mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">Growth</div>
                      <div className="text-sm font-medium text-foreground">{career.growth}</div>
                    </div>
                    <div className="text-center">
                      <GraduationCap className="h-4 w-4 text-primary mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">Education</div>
                      <div className="text-sm font-medium text-foreground truncate">
                        {career.education.split(" ")[0]}
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-4 w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    asChild
                  >
                    <Link href={`/careers/${career.title.toLowerCase().replace(/\s+/g, "-")}`}>
                      View Full Profile
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
