"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isImageExpanded, setIsImageExpanded] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header className="fixed top-0 w-full glass-effect z-50 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="#home" className="flex items-center space-x-3 group">
            <div className="relative">
              <div
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:scale-110"
                onClick={(e) => {
                  e.preventDefault()
                  setIsImageExpanded(true)
                }}
              >
                <Image
                  src="/download.png?height=40&width=40"
                  alt="Gaurav Goyal"
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>

              {/* Expanded Image Modal */}
              {isImageExpanded && (
                <div
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-left justify-left p-4"
                  onClick={() => setIsImageExpanded(false)}
                >
                  <div className="relative animate-fade-in">
                    <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                      <Image
                        src="/download.png?height=320&width=320"
                        alt="Gaurav Goyal"
                        width={320}
                        height={320}
                        className="object-cover"
                      />
                    </div>
                    <button
                      onClick={() => setIsImageExpanded(false)}
                      className="absolute -top-2 -right-2 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                    >
                      <X className="h-4 w-4 text-white" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="text-2xl font-bold gradient-text animate-fade-in">Gaurav</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="hover:scale-110 transition-transform duration-300"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5 rotate-0 scale-100 transition-all" />
                ) : (
                  <Moon className="h-5 w-5 rotate-0 scale-100 transition-all" />
                )}
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:scale-110 transition-transform duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border/50 animate-slide-up">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-3 text-muted-foreground hover:text-primary transition-colors duration-300 hover:translate-x-2"
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
