"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"

const teamMembers = [
  {
    id: 1,
    name: "ANTOR",
    shortTitle: "Owner & Dev",
    image: PlaceHolderImages.find((img) => img.id === "user1")?.imageUrl,
    fullName: "Antor Ray",
    fullTitle: "Owner & Lead Developer",
    footerText: "-- JONONI COMPUTER --",
    color: "bg-green-500",
  },
  {
    id: 2,
    name: "LIMON",
    shortTitle: "Dev",
    image: PlaceHolderImages.find((img) => img.id === "user2")?.imageUrl,
    fullName: "Limon",
    fullTitle: "Frontend Developer",
    footerText: "-- JONONI COMPUTER --",
    color: "bg-blue-500",
  },
  {
    id: 3,
    name: "SAMIM",
    shortTitle: "Dev",
    image: PlaceHolderImages.find((img) => img.id === "user3")?.imageUrl,
    fullName: "Samim",
    fullTitle: "Technical Support",
    footerText: "-- JONONI COMPUTER --",
    color: "bg-purple-500",
  },
]

export function TeamSection() {
  const [activeMember, setActiveMember] = useState(1) // Antor as default active

  return (
    <section className="py-24 bg-background overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-4"
          >
            Experts Behind the Hub
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Meet Our <span className="text-accent">Team</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto items-center">
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: member.id * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setActiveMember(member.id)}
              className={cn(
                "relative group cursor-pointer transition-all duration-500",
                activeMember === member.id ? "scale-105 z-20" : "scale-95 opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
              )}
            >
              {/* Member Card */}
              <div className="bg-[#1a233a] rounded-[2.5rem] p-8 pt-20 text-center shadow-2xl border border-white/5 relative">
                {/* Profile Image - Overlapping Top */}
                <div className="absolute -top-14 left-1/2 -translate-x-1/2">
                  <div className="relative w-32 h-32 md:w-40 md:h-40">
                    <div className="absolute inset-0 rounded-full border-4 border-accent/20 group-hover:border-accent/40 transition-colors animate-pulse" />
                    <div className="absolute inset-2 rounded-full overflow-hidden bg-slate-800 border-4 border-[#1a233a]">
                      <Image
                        src={member.image || "/placeholder.jpg"}
                        alt={member.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    {/* Badge */}
                    <div className="absolute bottom-2 right-0 bg-accent text-accent-foreground text-[8px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-tighter">
                      Staff
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="mt-6 space-y-4">
                  <AnimatePresence mode="wait">
                    {activeMember === member.id ? (
                      <motion.div
                        key="active-info"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-col items-center justify-center space-y-2"
                      >
                        <h4 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{member.fullName}</h4>
                        <div className="flex items-center gap-2">
                          <span className={cn("w-2 h-2 rounded-full animate-pulse", member.color)} />
                          <p className="text-accent text-sm font-bold uppercase tracking-widest">{member.fullTitle}</p>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="inactive-info"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-col items-center justify-center space-y-1"
                      >
                        <h4 className="text-xl font-bold text-white/80">{member.name}</h4>
                        <p className="text-muted-foreground text-sm font-medium">{member.shortTitle}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="pt-6 border-t border-white/5">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-white/40 group-hover:text-accent transition-colors">
                      {member.footerText}
                    </p>
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
