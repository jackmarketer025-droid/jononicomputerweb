"use client"

import { motion } from "framer-motion"
import { 
  Code2, 
  Smartphone, 
  Globe, 
  FileText, 
  Scale, 
  GraduationCap, 
  Printer, 
  CreditCard, 
  BadgeCheck, 
  ArrowUpRight 
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    category: "Digital & IT Solutions",
    description: "Modern web development and digital marketing strategies to grow your business.",
    icon: <Code2 className="w-8 h-8 text-accent" />,
    items: ["Web Development", "Digital Marketing", "Graphics Design", "UI/UX Design"],
    featured: true,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    category: "Legal & Educational Hub",
    description: "Professional legal composing and educational assistance services.",
    icon: <Scale className="w-8 h-8 text-primary" />,
    items: ["Land Deeds", "Legal Composing", "Bengali/English Typing", "Online Applications"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Printing & Govt Services",
    description: "High-quality digital printing and government document processing.",
    icon: <Printer className="w-8 h-8 text-white" />,
    items: ["Digital Printing", "NID/Passport", "E-Return Filing", "Lamination"],
    featured: false,
    className: "md:col-span-1 md:row-span-2",
  },
  {
    category: "Hardware Solutions",
    description: "Reliable computer repair and hardware maintenance.",
    icon: <Smartphone className="w-8 h-8 text-accent/80" />,
    items: ["PC Repair", "Software Install", "Networking", "Security Setup"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-4">
              Comprehensive <span className="text-accent">Services</span> <br />
              Tailored for Success
            </h2>
            <p className="text-muted-foreground text-lg">
              জননী কম্পিউটার হাব-এ আমরা আধুনিক প্রযুক্তি ও আইনি সহায়তার এক অনন্য সংমিশ্রণ প্রদান করি।
            </p>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-2 text-accent font-medium hover:underline cursor-pointer">
              View all services <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group glass-card p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between ${service.className}`}
            >
              {/* Hover Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:border-accent/30 transition-colors">
                    {service.icon}
                  </div>
                  {service.featured && (
                    <Badge className="bg-accent text-accent-foreground font-bold px-3 py-1">Featured</Badge>
                  )}
                </div>

                <h3 className="text-2xl font-bold mb-3">{service.category}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-3 mt-auto">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-6 h-6 text-accent/50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}