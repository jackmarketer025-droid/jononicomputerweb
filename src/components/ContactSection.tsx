"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, MessageCircle, Clock, Mail, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-8 leading-tight">
              Let's Build Something <br className="hidden md:block" />
              <span className="text-gradient">Extraordinary</span>
            </h2>
            
            <div className="space-y-6 md:space-y-8 max-w-lg mx-auto md:mx-0">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Our Location</h4>
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    Congress Madrasha Market, <br />
                    Ranirbandar, Dinajpur, Bangladesh.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Phone & WhatsApp</h4>
                  <p className="text-muted-foreground text-sm md:text-base">01720296485</p>
                  <p className="text-accent font-medium mt-1 text-xs md:text-sm">Available 24/7 for support</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Working Hours</h4>
                  <p className="text-muted-foreground text-sm md:text-base">Saturday — Thursday</p>
                  <p className="text-muted-foreground text-sm md:text-base">09:00 AM — 09:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-10 md:mt-12 flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-4">
              <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl px-8 h-12" asChild>
                <a href="https://wa.me/8801720296485" target="_blank" className="flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl px-8 border-white/10 hover:bg-white/5 h-12">
                <a href="mailto:info@jononihub.com" className="flex items-center justify-center gap-2">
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
            className="relative order-first lg:order-last"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-accent/10 blur-2xl -z-10 rounded-3xl" />
            <div className="glass-card p-3 md:p-4 rounded-[2rem] md:rounded-[2.5rem] border-white/10 aspect-square overflow-hidden group">
              <div className="w-full h-full bg-slate-950 rounded-[1.5rem] md:rounded-[1.8rem] relative overflow-hidden">
                {/* Google Maps Embed */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.130095873917!2d88.85502755!3d25.73318995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fcc053748259d7%3A0x6b53982f6e91f16d!2sRanirbandar!5e0!3m2!1sen!2sbd!4v1740234145638!5m2!1sen!2sbd"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(1) invert(0.9) opacity(0.6)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="hover:filter-none hover:opacity-100 transition-all duration-700"
                />
                
                {/* Visual Accent Overlays */}
                <div className="absolute top-4 right-4 z-10">
                   <a 
                     href="https://maps.app.goo.gl/Ranirbandar" 
                     target="_blank" 
                     className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-[10px] font-bold text-accent backdrop-blur-md hover:bg-accent hover:text-accent-foreground transition-all"
                   >
                      OPEN IN GOOGLE MAPS
                      <ExternalLink className="w-3 h-3" />
                   </a>
                </div>
                
                <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
                  <div className="bg-slate-900/80 backdrop-blur-sm p-3 rounded-xl border border-white/5">
                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Headquarters</p>
                    <p className="text-xs font-bold text-accent">Ranirbandar, Dinajpur</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
