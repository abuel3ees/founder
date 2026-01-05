"use client"

import { useEffect, useRef, useState } from "react"
import { Link } from "@inertiajs/react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

const words = ["career", "passion", "path", "purpose", "thing"]

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentWord, setCurrentWord] = useState(0)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Video with stronger overlay */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster="/students-studying-together-warm-lighting.jpg"
        >
          <source
            src="https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-background/85" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      </div>

      {/* Floating organic shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "-3s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32">
        <div className="max-w-4xl">
          {/* Eyebrow - more casual */}
          <div className="inline-flex items-center gap-2 mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground tracking-wide">
              for students who want more than guessing
            </span>
          </div>

          {/* Main headline - expressive typography */}
          <h1 className="mb-8">
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-foreground leading-[0.95]">
              find your
            </span>
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95] mt-2">
              <span className="font-serif italic text-primary transition-all duration-500">{words[currentWord]}</span>
              <span className="text-muted-foreground/30">.</span>
            </span>
          </h1>

          {/* Subheadline - conversational */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-12 leading-relaxed">
            Not sure what to do with your life? Same. We built this to help you figure it out—no pressure, no judgment,
            just clarity.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Button size="lg" className="rounded-full px-8 text-base group" asChild>
              <Link href="/quiz">
                take the quiz
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="rounded-full px-8 text-base text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link href="/careers">or just browse around</Link>
            </Button>
          </div>
        </div>

        {/* Scroll hint - more subtle */}
        <div className="absolute bottom-12 left-6 hidden lg:flex items-center gap-3 text-muted-foreground/50">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-muted-foreground/30 to-transparent" />
          <span className="text-xs tracking-widest uppercase rotate-90 origin-left translate-y-6">scroll</span>
        </div>
      </div>
    </section>
  )
}
