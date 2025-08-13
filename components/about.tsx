"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Palette, Zap, Award, Users, Coffee } from "lucide-react"

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".scroll-reveal")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: Award, label: "Years Experience", value: "Learner" },
    { icon: Users, label: "Projects Completed", value: "2+" },
    { icon: Coffee, label: "Cups of Coffee", value: "1000+" },
  ]

  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code that stands the test of time with best practices and modern patterns.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Creating beautiful, intuitive interfaces that users love to interact with, focusing on user experience.",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimizing applications for speed, accessibility, and seamless user experience across all devices.",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 scroll-reveal">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 scroll-reveal">
            Get to know more about my journey and what drives me
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mb-16 scroll-reveal">
            {stats.map(({ icon: Icon, label, value }, index) => (
              <div key={label} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold mb-2 gradient-text">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            {/* Text Content */}
            <div className="scroll-reveal">
              <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  I'm Gaurav, a passionate full-stack developer with over 5 years of experience creating digital
                  solutions that bridge the gap between design and functionality. I love turning complex problems into
                  simple, beautiful, and intuitive designs.
                </p>
                <p className="text-lg leading-relaxed">
                  My journey began with curiosity about how websites work, and it has evolved into a deep passion for
                  crafting exceptional user experiences. I believe in continuous learning and staying updated with the
                  latest technologies and best practices.
                </p>
                <p className="text-lg leading-relaxed">
                  When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
                  mentoring aspiring developers, or sharing my knowledge through blog posts and community talks.
                </p>
              </div>
            </div>

            {/* Profile Image/Animation */}
            <div className="flex justify-center scroll-reveal">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-primary/20 via-blue-500/20 to-green-500/20 rounded-full flex items-center justify-center animate-float">
                  <div className="w-64 h-64 glass-effect rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform duration-300">
                    <span className="text-8xl">👨‍💻</span>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-ping"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid sm:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <Card
                key={highlight.title}
                className="group hover:scale-105 transition-all duration-300 glass-effect border-0 scroll-reveal"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <highlight.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{highlight.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
