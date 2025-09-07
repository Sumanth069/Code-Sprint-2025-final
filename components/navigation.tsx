"use client"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Code2 } from "lucide-react"
import { useEffect, useState } from "react"

export function Navigation() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#schedule", label: "Schedule" },
    { href: "#prizes", label: "Prizes" },
    { href: "#register", label: "Register" },
  ]

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 border-b transition-all duration-500 ${
        isScrolled
          ? "bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/50 shadow-lg"
          : "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <button onClick={() => handleNavClick("#home")} className="flex items-center space-x-2 group">
            <Code2 className="h-6 w-6 text-primary transition-transform group-hover:scale-110" />
            <span className="text-xl font-bold gradient-text">CodeSprint 2025</span>
          </button>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`text-sm font-medium transition-all duration-300 hover:text-primary hover:scale-105 ${
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <Button
            onClick={() => handleNavClick("#register")}
            className="hidden md:inline-flex transition-all duration-300 hover:scale-105 animate-pulse-glow"
          >
            Register Now
          </Button>
        </div>
      </div>
    </nav>
  )
}
