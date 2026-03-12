
"use client"

import { motion } from "framer-motion"
import { Shield, Zap, Rocket, Diamond } from "lucide-react"

const features = [
  {
    title: "Creative Approach",
    titleBn: "সৃজনশীল দৃষ্টিভঙ্গি",
    description: "আমরা প্রতিটি প্রোজেক্টে নতুনত্ব এবং সৃজনশীলতা বজায় রাখি যাতে আপনার ব্যবসা অনন্য হয়ে ওঠে।",
    icon: <Shield className="w-8 h-8 text-accent" />,
    delay: 0.1
  },
  {
    title: "Expert Team",
    titleBn: "দক্ষ টিম",
    description: "আমাদের রয়েছে অভিজ্ঞ এবং দক্ষ আইটি প্রফেশনাল টিম, যারা আপনার ডিজিটাল সমস্যা সমাধানে বদ্ধপরিকর।",
    icon: <Zap className="w-8 h-8 text-primary" />,
    delay: 0.2
  },
  {
    title: "Fast Delivery",
    titleBn: "দ্রুত ডেলিভারি",
    description: "সময়মতো মানসম্মত কাজ ডেলিভারি দেওয়া আমাদের অন্যতম লক্ষ্য। আমরা কোয়ালিটির সাথে আপস করি না।",
    icon: <Rocket className="w-8 h-8 text-white" />,
    delay: 0.3
  },
  {
    title: "24/7 Support",
    titleBn: "২৪/৭ সাপোর্ট",
    description: "যেকোনো সমস্যায় আমরা আছি আপনার পাশে। আমাদের সাপোর্ট টিম দিন-রাত আপনার সেবায় নিয়োজিত।",
    icon: <Diamond className="w-8 h-8 text-accent" />,
    delay: 0.4
  }
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black italic mb-6 tracking-tight text-white uppercase">
            Why We Are <span className="text-accent">The Best?</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
            We don't just build websites; we build experiences that drive growth and engagement.
          </p>
        </motion.div>

        {/* Features Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ 
                scale: 1.05, 
                y: -15,
                rotate: 3,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              whileTap={{ scale: 0.95, rotate: -2 }}
              transition={{ duration: 0.5, delay: feature.delay }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2.5rem] bg-[#1a233a]/80 border border-white/5 hover:border-accent/40 transition-colors duration-500 relative cursor-pointer shadow-xl hover:shadow-accent/20"
            >
              {/* Inner Glow Background */}
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="mb-8 inline-flex p-4 rounded-2xl bg-white/5 group-hover:bg-accent/20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-inner">
                  {feature.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-primary tracking-tight">
                  {feature.title}
                </h3>
                <h4 className="text-base font-semibold mb-5 text-accent/90 font-body">
                  {feature.titleBn}
                </h4>
                <p className="text-muted-foreground/80 text-sm md:text-base leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Decorative Line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-accent group-hover:w-1/2 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
