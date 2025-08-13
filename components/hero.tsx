"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download, ArrowDown } from "lucide-react"
import Link from "next/link"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Greeting */}
          <div className="animate-slide-up mb-6">
            <span className="text-lg sm:text-xl text-muted-foreground font-medium">Hello, I'm</span>
          </div>

          {/* Name */}
          <h1
            className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="gradient-text">Gaurav</span>
          </h1>

          {/* Title */}
          <div className="animate-slide-up mb-8" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground/90 mb-4">
              Full-Stack Developer
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Crafting exceptional digital experiences with modern technologies. Passionate about clean code, innovative
              solutions, and bringing ideas to life.
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Button size="lg" className="group hover:scale-105 transition-all duration-300 animate-glow" asChild>
              <Link href="#projects">
                View My Work
                <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hover:scale-105 transition-all duration-300 glass-effect bg-transparent"
              asChild
            >
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 animate-slide-up" style={{ animationDelay: "0.8s" }}>
            {[
              { icon: Github, href: "https://github.com/gaurav", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/gaurav", label: "LinkedIn" },
              { icon: Mail, href: "mailto:gaurav@example.com", label: "Email" },
              { icon: Download, href: "/resume.pdf", label: "Resume" },
            ].map(({ icon: Icon, href, label }, index) => (
              <Button
                key={label}
                variant="ghost"
                size="icon"
                className="hover:scale-110 hover:text-primary transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${0.9 + index * 0.1}s` }}
                asChild
              >
                <Link
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <Icon className="h-6 w-6" />
                  <span className="sr-only">{label}</span>
                </Link>
              </Button>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollToAbout}
              className="rounded-full hover:scale-110 transition-all duration-300"
            >
              <ArrowDown className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
