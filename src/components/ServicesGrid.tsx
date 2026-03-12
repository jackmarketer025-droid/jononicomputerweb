
"use client"

import { motion } from "framer-motion"
import {
  Code2,
  Smartphone,
  Printer,
  Scale,
  ArrowUpRight,
  TrendingUp,
  Palette,
  ClipboardList,
  FileCheck,
  Plane,
  PartyPopper
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    category: "Web & UI/UX Development",
    description: "Modern web development and user interface design to build a strong digital presence.",
    icon: <Code2 className="w-6 h-6 md:w-8 md:h-8 text-accent" />,
    items: ["Custom Websites", "E-commerce Solutions", "UI/UX Design", "Web Maintenance"],
    featured: true,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Digital Marketing",
    description: "Strategic marketing to increase your brand's reach and engagement online.",
    icon: <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-primary" />,
    items: ["Social Media Ads", "SEO Optimization", "Content Marketing", "Email Campaigns"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Graphics Design",
    description: "Creative visual concepts that bring your brand's identity to life.",
    icon: <Palette className="w-6 h-6 md:w-8 md:h-8 text-white" />,
    items: ["Logo Design", "Brand Identity", "Marketing Materials", "Vector Art"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Invitation & Event Cards",
    description: "Custom designed invitation cards for all your special occasions and traditional events.",
    icon: <PartyPopper className="w-6 h-6 md:w-8 md:h-8 text-accent" />,
    items: ["Wedding Cards (বিবাহ)", "Halkhata Cards (হালখাতা)", "Aqiqah & Circumcision", "Birthday & Annaprashan"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Online Admission & Form Fill-up",
    description: "Professional assistance for university, college, and government job applications.",
    icon: <ClipboardList className="w-6 h-6 md:w-8 md:h-8 text-accent" />,
    items: ["University Admission", "College Form Fill-up", "Job Applications", "Admission Results"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Tax & Licensing Solutions",
    description: "Professional tax filing and business licensing consultancy services.",
    icon: <FileCheck className="w-6 h-6 md:w-8 md:h-8 text-primary" />,
    items: ["E-Return (Zero Return)", "TIN & BIN Certificate", "IRC/ERC (Export/Import)", "Trade & Fire License"],
    featured: true,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Travel & Visa Solutions",
    description: "Professional ticketing and visa processing for domestic and international travel.",
    icon: <Plane className="w-6 h-6 md:w-8 md:h-8 text-white" />,
    items: ["Air, Train & Bus Tickets", "Indian Medical Appointment", "Hotel Booking", "Asian Visa Processing"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Legal & Educational Hub",
    description: "Professional legal composing and educational assistance services.",
    icon: <Scale className="w-6 h-6 md:w-8 md:h-8 text-accent/80" />,
    items: ["Land Deeds", "Legal Composing", "Bengali/English Typing", "Document Drafts"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Printing & Govt Services",
    description: "High-quality digital printing and government document processing.",
    icon: <Printer className="w-6 h-6 md:w-8 md:h-8 text-primary/80" />,
    items: ["Digital Printing", "NID/Passport", "E-Return Filing", "Lamination"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    category: "Hardware Solutions",
    description: "Reliable computer repair and hardware maintenance.",
    icon: <Smartphone className="w-6 h-6 md:w-8 md:h-8 text-white/80" />,
    items: ["PC Repair", "Software Install", "Networking", "Security Setup"],
    featured: false,
    className: "md:col-span-1 md:row-span-1",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
}

export function ServicesGrid() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-4">
              Comprehensive <span className="text-accent">Services</span> <br className="hidden md:block" />
              Tailored for Success
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              জননী কম্পিউটার হাব-এ আমরা আধুনিক প্রযুক্তি ও আইনি সহায়তার এক অনন্য সংমিশ্রণ প্রদান করি।
            </p>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-2 text-accent font-medium hover:underline cursor-pointer group">
              View all services <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.category}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 10 }
              }}
              className={`group glass-card p-6 md:p-8 rounded-[2rem] md:rounded-3xl relative overflow-hidden flex flex-col justify-between cursor-pointer ${service.className}`}
            >
              {/* Animated Glow Overlay */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent/0 via-accent/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10" />

              <div>
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <motion.div 
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    className="p-2.5 md:p-3 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 group-hover:border-accent/30 transition-colors"
                  >
                    {service.icon}
                  </motion.div>
                  {service.featured && (
                    <Badge className="bg-accent text-accent-foreground font-bold px-3 py-1 animate-pulse">Featured</Badge>
                  )}
                </div>

                <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 group-hover:text-accent transition-colors">
                  {service.category}
                </h3>
                <p className="text-sm md:text-muted-foreground mb-4 md:mb-6 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-2 md:gap-3 mt-auto">
                {service.items.map((item) => (
                  <motion.li 
                    key={item} 
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 text-xs md:text-sm font-medium"
                  >
                    <div className="shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="truncate group-hover:text-white transition-colors">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 hidden md:block">
                <ArrowUpRight className="h-6 w-6 text-accent" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
