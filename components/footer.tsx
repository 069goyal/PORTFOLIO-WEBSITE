"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, Twitter, Heart, ArrowUp, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-muted/50 border-t relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4 gradient-text">Gaurav</h3>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                Full-Stack Developer passionate about creating exceptional digital experiences. Turning ideas into
                reality with clean code and innovative solutions.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: Github, href: "https://github.com/069goyal", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/gaurav-go9al/", label: "LinkedIn" },
                  { icon: X, href: "https://x.com/Gaurav16175550", label: "X" },
                  { icon: Mail, href: "mailto:ggoyal069@gmail.com", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <Button
                    key={label}
                    variant="ghost"
                    size="icon"
                    className="hover:scale-110 hover:text-primary transition-all duration-300 hover:-translate-y-1"
                    asChild
                  >
                    <Link
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="sr-only">{label}</span>
                    </Link>
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-primary">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { href: "#home", label: "Home" },
                  { href: "#about", label: "About" },
                  { href: "#skills", label: "Skills" },
                  { href: "#projects", label: "Projects" },
                  { href: "#contact", label: "Contact" },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4 text-primary">Services</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="hover:text-primary transition-colors cursor-default">Web Development</li>
                <li className="hover:text-primary transition-colors cursor-default">Mobile Apps</li>
                <li className="hover:text-primary transition-colors cursor-default">UI/UX Design</li>
                <li className="hover:text-primary transition-colors cursor-default">Consulting</li>
                <li className="hover:text-primary transition-colors cursor-default">Code Review</li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border/50 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-muted-foreground text-center sm:text-left mb-4 sm:mb-0 flex items-center">
              &copy; {new Date().getFullYear()} Gaurav. Made with
              <Heart className="h-4 w-4 mx-1 text-red-500 fill-current animate-pulse" />
              in India
            </p>

            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="hover:scale-110 transition-all duration-300 group"
            >
              <ArrowUp className="h-4 w-4 mr-2 group-hover:-translate-y-1 transition-transform" />
              Back to Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
