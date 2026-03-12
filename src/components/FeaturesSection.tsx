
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
        {/* Updated Header Section with Two Colors */}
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
              transition={{ duration: 0.5, delay: feature.delay }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] bg-[#1a233a]/80 border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="mb-6 inline-flex p-3 rounded-2xl bg-white/5 group-hover:bg-accent/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 text-primary">
                {feature.title}
              </h3>
              <h4 className="text-sm font-medium mb-4 text-accent/80 font-body">
                {feature.titleBn}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
