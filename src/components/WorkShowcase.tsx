
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"

const categories = ["All", "Branding", "Web Design", "Web Development", "Page Setup", "Digital Marketing"]

const projects = [
  { id: 1, category: "Web Design", title: "Interior Design Web", image: PlaceHolderImages.find(img => img.id === 'work1')?.imageUrl },
  { id: 2, category: "Digital Marketing", title: "Growth Analytics", image: PlaceHolderImages.find(img => img.id === 'work2')?.imageUrl },
  { id: 3, category: "Web Development", title: "Fintech Platform", image: PlaceHolderImages.find(img => img.id === 'work3')?.imageUrl },
  { id: 4, category: "Branding", title: "Minimal Logo Set", image: PlaceHolderImages.find(img => img.id === 'work4')?.imageUrl },
  { id: 5, category: "Page Setup", title: "Govt Form Processing", image: PlaceHolderImages.find(img => img.id === 'work5')?.imageUrl },
  { id: 6, category: "Web Design", title: "Corporate Portal", image: PlaceHolderImages.find(img => img.id === 'work6')?.imageUrl },
]

export function WorkShowcase() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <p className="text-primary text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-4">Our Work</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Work Showcase</h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl">
            We build premium digital experiences tailored to each category.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 border",
                activeCategory === category
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-white/10 hover:border-white/30"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-white/5 border border-white/5"
              >
                <Image
                  src={project.image || ""}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <p className="text-accent text-xs font-bold uppercase tracking-widest mb-2">{project.category}</p>
                  <h4 className="text-xl font-bold text-white">{project.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
