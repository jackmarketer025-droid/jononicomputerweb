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
    fullName: "Antor Ray",
    title: "Owner & Dev",
    company: "Jononi Computer",
    image: PlaceHolderImages.find((img) => img.id === "user1")?.imageUrl,
    color: "bg-green-500",
  },
  {
    id: 2,
    name: "LIMON",
    fullName: "Limon",
    title: "Dev",
    company: "Jononi Computer",
    image: PlaceHolderImages.find((img) => img.id === "user2")?.imageUrl,
    color: "bg-blue-500",
  },
  {
    id: 3,
    name: "SAMIM",
    fullName: "Samim",
    title: "Dev",
    company: "Jononi Computer",
    image: PlaceHolderImages.find((img) => img.id === "user3")?.imageUrl,
    color: "bg-purple-500",
  },
]

export function TeamSection() {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-32 bg-background overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent text-[10px] font-bold uppercase tracking-[0.4em] mb-4"
          >
            EXPERTS BEHIND THE HUB
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          >
            Meet Our <span className="text-accent">Team</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredMember(member.id)}
              onMouseLeave={() => setHoveredMember(null)}
              className="relative group cursor-pointer"
            >
              {/* Member Card */}
              <div className="bg-[#1a233a]/60 backdrop-blur-sm rounded-[2.5rem] p-8 pt-24 text-center border border-white/5 hover:border-accent/30 transition-all duration-500 shadow-xl group-hover:shadow-accent/10">
                
                {/* Profile Image Container */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 md:w-36 md:h-36">
                  <div className="relative w-full h-full">
                    {/* Outer Rotating Border */}
                    <div className="absolute -inset-1 rounded-full border-2 border-dashed border-accent/40 group-hover:rotate-180 transition-transform duration-1000" />
                    {/* Inner Image */}
                    <div className="absolute inset-0 rounded-full overflow-hidden bg-slate-800 border-4 border-[#1a233a] shadow-inner">
                      <Image
                        src={member.image || "/placeholder.jpg"}
                        alt={member.fullName}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h4 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                    {member.fullName}
                  </h4>
                  
                  <div className="flex flex-col items-center gap-1">
                    <p className="text-accent text-sm font-bold uppercase tracking-widest">
                      {member.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", member.color)} />
                      <p className="text-muted-foreground text-[10px] md:text-xs font-medium uppercase tracking-tighter">
                        {member.company}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 mt-4">
                    <p className="text-[9px] font-black tracking-[0.2em] text-white/30 group-hover:text-accent transition-colors">
                      -- JONONI COMPUTER --
                    </p>
                  </div>
                </div>

                {/* Animated Gradient Glow */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
