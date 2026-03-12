
"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const testimonials = [
  {
    name: "মোঃ আব্দুল মালেক",
    role: "Local Businessman",
    content: "রানীরবন্দরের সবচাইতে ভালো ডিজিটাল সার্ভিস সেন্টার। তাদের আইনি পরামর্শ ও দলিল লিখন খুবই নিখুঁত এবং দ্রুত।",
    avatar: PlaceHolderImages.find(img => img.id === 'user1')?.imageUrl,
    rating: 5
  },
  {
    name: "Jannatul Ferdaus",
    role: "Entrepreneur",
    content: "High-quality web design and fast support. They helped me grow my business online with modern IT solutions.",
    avatar: PlaceHolderImages.find(img => img.id === 'user2')?.imageUrl,
    rating: 5
  },
  {
    name: "শফিকুল ইসলাম",
    role: "Service Holder",
    content: "অনলাইন আবেদন এবং এনআইডি সংক্রান্ত যেকোনো কাজের জন্য জননী কম্পিউটার হাব সেরা। তাদের ব্যবহার খুবই চমৎকার।",
    avatar: PlaceHolderImages.find(img => img.id === 'user3')?.imageUrl,
    rating: 5
  }
]

export function TestimonialsSection() {
  return (
    <div className="mt-20 md:mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h3 className="text-xl md:text-3xl font-bold mb-4">What Our <span className="text-accent">Clients Say</span></h3>
        <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
          আমাদের গ্রাহকদের সন্তুষ্টিই আমাদের সার্থকতা। দেখুন তারা আমাদের সম্পর্কে কি বলছেন।
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto px-4">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="glass-card border-white/5 bg-[#1a233a]/40 h-full">
                    <CardContent className="p-6 md:p-8 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                          ))}
                        </div>
                        <Quote className="w-8 h-8 text-primary/20 mb-4" />
                        <p className="text-sm md:text-base text-muted-foreground leading-relaxed italic mb-6">
                          "{testimonial.content}"
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 border border-accent/20">
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                          <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="text-sm font-bold text-white">{testimonial.name}</h4>
                          <p className="text-[10px] text-accent/60 uppercase tracking-wider">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="left-[-50px] border-white/10 hover:bg-accent/10 hover:text-accent" />
            <CarouselNext className="right-[-50px] border-white/10 hover:bg-accent/10 hover:text-accent" />
          </div>
        </Carousel>
      </div>
    </div>
  )
}
