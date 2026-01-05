import { Link } from "@inertiajs/react"

export function Footer() {
  return (
    <footer className="py-16 bg-background border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12">
          {/* Brand */}
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative h-8 w-8">
                <div className="absolute inset-0 rounded-full bg-primary" />
                <div className="absolute inset-0.5 rounded-full bg-background flex items-center justify-center">
                  <span className="font-serif text-sm text-primary">f</span>
                </div>
              </div>
              <span className="text-foreground">figured</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              helping students find careers that actually fit.
              <br />
              no fluff. no pressure.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-12">
            <div>
              <h4 className="text-sm font-medium text-foreground mb-4">explore</h4>
              <div className="flex flex-col gap-2">
                {["careers", "quiz", "paths"].map((link) => (
                  <Link
                    key={link}
                    href={`/${link}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-4">company</h4>
              <div className="flex flex-col gap-2">
                {["about", "blog", "contact"].map((link) => (
                  <Link
                    key={link}
                    href={`/${link}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-4">legal</h4>
              <div className="flex flex-col gap-2">
                {["privacy", "terms"].map((link) => (
                  <Link
                    key={link}
                    href={`/${link}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} figured</p>
          <p className="text-sm text-muted-foreground">made for students, by people who've been there</p>
        </div>
      </div>
    </footer>
  )
}
