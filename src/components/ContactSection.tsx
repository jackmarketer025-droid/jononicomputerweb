"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, MessageCircle, Clock, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-headline font-bold mb-8">
              Let's Build Something <br />
              <span className="text-gradient">Extraordinary</span>
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Our Location</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Congress Madrasha Market, <br />
                    Ranirbandar, Dinajpur, Bangladesh.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Phone & WhatsApp</h4>
                  <p className="text-muted-foreground">01720296485</p>
                  <p className="text-accent font-medium mt-1">Available 24/7 for support</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Working Hours</h4>
                  <p className="text-muted-foreground">Saturday — Thursday</p>
                  <p className="text-muted-foreground">09:00 AM — 09:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl px-8" asChild>
                <a href="https://wa.me/8801720296485" target="_blank" className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </Button>
              <Button variant="outline" size="lg" className="rounded-xl px-8 border-white/10 hover:bg-white/5">
                <a href="mailto:info@jononihub.com" className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Email Us
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-accent/10 blur-2xl -z-10 rounded-3xl" />
            <div className="glass-card p-4 rounded-[2.5rem] border-white/10 aspect-square md:aspect-video lg:aspect-square overflow-hidden group">
              {/* Placeholder for map or office photo */}
              <div className="w-full h-full bg-slate-900 rounded-[1.8rem] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-20" />
                <div className="relative text-center p-8">
                  <MapPin className="w-16 h-16 text-accent/20 mx-auto mb-4 group-hover:scale-110 transition-transform duration-500" />
                  <p className="text-white/20 font-bold uppercase tracking-widest text-sm">Ranirbandar, Dinajpur</p>
                  <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-muted-foreground">
                    Visit us for premium digital solutions <br /> and professional legal assistance.
                  </div>
                </div>
                
                {/* Visual Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-accent/20 blur-[60px] rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}