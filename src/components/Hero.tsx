"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold mb-6"
        >
          <Sparkles className="w-3 h-3" />
          <span>Premier IT & Legal Hub in Dinajpur</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-headline font-extrabold tracking-tighter mb-6"
        >
          Digital Transformation & <br />
          <span className="text-gradient">Legal Solutions</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl mb-10 font-body leading-relaxed"
        >
          জননী কম্পিউটার হাব: আপনার ডিজিটাল অগ্রযাত্রার বিশ্বস্ত সঙ্গী। <br className="hidden md:block" />
          We empower businesses with modern IT infrastructure and seamless legal consultancy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all group shadow-lg shadow-primary/20">
            <Link href="#services" className="flex items-center gap-2">
              Explore Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full border-border/50 hover:bg-accent/10 hover:text-accent hover:border-accent/50 transition-all">
            <Link href="https://wa.me/8801720296485" target="_blank" className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-accent" />
              Contact WhatsApp
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}