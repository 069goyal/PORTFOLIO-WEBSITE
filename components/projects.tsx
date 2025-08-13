"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Projects() {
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

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A modern full-stack e-commerce solution with advanced features like real-time inventory, payment processing, and comprehensive admin dashboard.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS", "Redis"],
      liveUrl: "https://ecommerce-demo.vercel.app",
      githubUrl: "https://github.com/gaurav/ecommerce-platform",
      featured: true,
      stars: 124,
    },
    {
      title: "AI Task Manager",
      description:
        "Intelligent task management app with AI-powered prioritization, team collaboration, and real-time synchronization across devices.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "Node.js", "OpenAI", "Socket.io", "MongoDB", "Material-UI"],
      liveUrl: "https://ai-taskmanager.vercel.app",
      githubUrl: "https://github.com/gaurav/ai-taskmanager",
      featured: true,
      stars: 89,
    },
    {
      title: "Real-time Analytics Dashboard",
      description:
        "Comprehensive analytics platform with real-time data visualization, custom reports, and interactive charts for business intelligence.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Vue.js", "D3.js", "Node.js", "InfluxDB", "WebSocket"],
      liveUrl: "https://analytics-dashboard.vercel.app",
      githubUrl: "https://github.com/gaurav/analytics-dashboard",
      featured: false,
      stars: 67,
    },
    {
      title: "Social Media Platform",
      description:
        "Modern social networking platform with real-time messaging, content sharing, and advanced privacy controls.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Next.js", "GraphQL", "Prisma", "PostgreSQL", "AWS S3"],
      liveUrl: "https://social-platform.vercel.app",
      githubUrl: "https://github.com/gaurav/social-platform",
      featured: false,
      stars: 156,
    },
    {
      title: "Cryptocurrency Tracker",
      description:
        "Real-time cryptocurrency tracking app with portfolio management, price alerts, and market analysis tools.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React Native", "Redux", "CoinGecko API", "Firebase"],
      liveUrl: "https://crypto-tracker.vercel.app",
      githubUrl: "https://github.com/gaurav/crypto-tracker",
      featured: false,
      stars: 92,
    },
    {
      title: "Learning Management System",
      description:
        "Comprehensive LMS with course creation, progress tracking, interactive quizzes, and video streaming capabilities.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "AWS", "Stripe"],
      liveUrl: "https://lms-platform.vercel.app",
      githubUrl: "https://github.com/gaurav/lms-platform",
      featured: true,
      stars: 203,
    },
  ]

  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 scroll-reveal">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 scroll-reveal">
            A showcase of my recent work and personal projects
          </p>

          {/* Featured Projects */}
          <div className="mb-20">
            <h3 className="text-2xl font-semibold mb-8 scroll-reveal">🌟 Featured Work</h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <Card
                  key={project.title}
                  className="group hover:scale-[1.02] transition-all duration-500 glass-effect border-0 overflow-hidden scroll-reveal"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 right-4 flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm font-medium">{project.stars}</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs hover:scale-110 transition-transform duration-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button size="sm" className="flex-1 group/btn" asChild>
                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2 group-hover/btn:rotate-45 transition-transform" />
                          Live Demo
                        </Link>
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 group/btn bg-transparent" asChild>
                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                          Code
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 scroll-reveal">💼 Other Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <Card
                  key={project.title}
                  className="group hover:scale-105 transition-all duration-300 glass-effect border-0 overflow-hidden scroll-reveal"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 flex items-center space-x-1 bg-black/20 backdrop-blur-sm rounded-full px-2 py-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span className="text-white text-xs">{project.stars}</span>
                    </div>
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-sm line-clamp-2">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" asChild>
                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Demo
                        </Link>
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
