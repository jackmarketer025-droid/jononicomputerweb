import Link from "next/link"
import { Monitor, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent/10">
              <Monitor className="w-5 h-5 text-accent" />
            </div>
            <span className="font-headline font-bold text-lg tracking-tight">
              JONONI <span className="text-accent">HUB</span>
            </span>
          </div>

          <div className="flex gap-8">
            <Link href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">Terms of Service</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">Refund Policy</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>
        
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Jononi Computer Hub & IT Solution. All rights reserved.</p>
          <p className="mt-1">Crafted for Excellence in Dinajpur.</p>
        </div>
      </div>
    </footer>
  )
}