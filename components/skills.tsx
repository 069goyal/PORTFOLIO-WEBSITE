"use client"

import { useEffect, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Skills() {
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

  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular", "JavaScript"],
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Backend",
      skills: ["Node.js", "Python", "Express.js", "FastAPI", "PostgreSQL", "MongoDB", "Redis"],
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      title: "DevOps & Tools",
      skills: ["Docker", "AWS", "Vercel", "Git", "GitHub Actions", "Linux", "Nginx"],
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      title: "Design & Others",
      skills: ["Figma", "UI/UX", "Responsive Design", "SEO", "Testing", "Agile", "Leadership"],
      color: "from-orange-500/20 to-red-500/20",
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 scroll-reveal">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 scroll-reveal">
            Technologies I work with to bring ideas to life
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <Card
                key={category.title}
                className={`group hover:scale-105 transition-all duration-500 glass-effect border-0 relative overflow-hidden scroll-reveal`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>

                <CardHeader className="relative z-10">
                  <CardTitle className="text-xl text-center group-hover:text-white transition-colors duration-300">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="hover:scale-110 transition-all duration-300 cursor-default group-hover:bg-white/20 group-hover:text-white"
                        style={{ animationDelay: `${skillIndex * 0.1}s` }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skill Progress Bars */}
          <div className="mt-20 scroll-reveal">
            <h3 className="text-2xl font-semibold text-center mb-12">Proficiency Levels</h3>
            <div className="max-w-4xl mx-auto space-y-6">
              {[
                { skill: "React/Next.js", level: 95 },
                { skill: "TypeScript", level: 90 },
                { skill: "Node.js", level: 88 },
                { skill: "Python", level: 85 },
                { skill: "UI/UX Design", level: 80 },
                { skill: "DevOps", level: 75 },
              ].map((item, index) => (
                <div key={item.skill} className="group">
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{item.skill}</span>
                    <span className="text-muted-foreground">{item.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full transition-all duration-1000 ease-out group-hover:from-primary group-hover:to-green-500"
                      style={{
                        width: `${item.level}%`,
                        animationDelay: `${index * 0.2}s`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
