import { Link } from "@inertiajs/react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Maximize, Minimize } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const navLinks = [
    { href: "/careers", label: "explore" },
    { href: "/quiz", label: "quiz" },
    { href: "/pathways", label: "paths" },
  ]

  // Keep fullscreen state in sync (ESC key, browser UI, etc.)
  useEffect(() => {
    const handler = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handler)
    return () => document.removeEventListener("fullscreenchange", handler)
  }, [])

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
        setIsFullscreen(true)
      } else {
        await document.exitFullscreen()
        setIsFullscreen(false)
      }
    } catch (err) {
      console.error("Fullscreen not supported", err)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 rounded-full bg-primary animate-blob" />
              <div className="absolute inset-1 rounded-full bg-background flex items-center justify-center">
                <span className="font-serif text-lg text-primary">f</span>
              </div>
            </div>
            <span className="text-lg tracking-tight text-foreground/80 group-hover:text-foreground transition-colors">
              figured
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary/50"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Fullscreen Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              className="rounded-full"
              aria-label="Toggle fullscreen"
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground rounded-full"
            >
              sign in
            </Button>

            <Button size="sm" className="rounded-full px-5">
              start free
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 p-4 rounded-2xl bg-card/95 backdrop-blur-xl border border-border">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 text-foreground hover:bg-secondary rounded-xl transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="flex gap-2 pt-4 mt-2 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 rounded-full"
                  onClick={() => {
                    toggleFullscreen()
                    setMobileMenuOpen(false)
                  }}
                >
                  fullscreen
                </Button>

                <Button variant="ghost" size="sm" className="flex-1 rounded-full">
                  sign in
                </Button>

                <Button size="sm" className="flex-1 rounded-full">
                  start free
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
