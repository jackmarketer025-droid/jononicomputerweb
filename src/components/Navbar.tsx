"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Monitor, Menu, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-background/80 backdrop-blur-md border-border py-3 shadow-lg" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
            <Monitor className="w-6 h-6 text-accent" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight hidden sm:block">
            JONONI <span className="text-accent">HUB</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#services" className="text-sm font-medium hover:text-accent transition-colors">Services</Link>
          <Link href="#about" className="text-sm font-medium hover:text-accent transition-colors">About Us</Link>
          <Link href="#contact" className="text-sm font-medium hover:text-accent transition-colors">Contact</Link>
          <Button asChild variant="outline" className="border-accent/50 hover:bg-accent/10 hover:text-accent">
            <Link href="https://wa.me/8801720296485" target="_blank" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link 
            href="#services" 
            className="text-lg font-medium p-2 hover:bg-accent/10 rounded-md"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link 
            href="#about" 
            className="text-lg font-medium p-2 hover:bg-accent/10 rounded-md"
            onClick={() => setMobileMenuOpen(false)}
          >
            About Us
          </Link>
          <Link 
            href="#contact" 
            className="text-lg font-medium p-2 hover:bg-accent/10 rounded-md"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <Button asChild className="w-full bg-accent text-accent-foreground">
            <Link href="https://wa.me/8801720296485" target="_blank" className="flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Message Us
            </Link>
          </Button>
        </div>
      )}
    </nav>
  )
}