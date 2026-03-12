import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { FeaturesSection } from "@/components/FeaturesSection"
import { ServicesGrid } from "@/components/ServicesGrid"
import { WorkShowcase } from "@/components/WorkShowcase"
import { PricingSection } from "@/components/PricingSection"
import { ContactSection } from "@/components/ContactSection"
import { Footer } from "@/components/Footer"
import { TestimonialsSection } from "@/components/TestimonialsSection"
import { TeamSection } from "@/components/TeamSection"

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Dynamic Background */}
      <div className="fixed inset-0 bg-background -z-50" />
      <div className="fixed inset-0 bg-grid-pattern opacity-5 -z-40 pointer-events-none" />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Features Section */}
        <FeaturesSection />

        {/* Portfolio / Work Showcase Section */}
        <WorkShowcase />

        <ServicesGrid />

        {/* Marketing Packages Section */}
        <PricingSection />
        
        {/* About & Testimonials Section */}
        <section id="about" className="py-16 md:py-24 bg-background relative overflow-hidden border-t border-white/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-5xl font-bold mb-6 leading-tight">Your One-Stop Shop for <br className="hidden sm:block" /> <span className="text-accent">IT Excellence</span></h2>
              <p className="text-base md:text-xl text-muted-foreground leading-relaxed px-2">
                জননী কম্পিউটার হাব & আইটি সলিউশন রানীরবন্দর-এর অন্যতম প্রধান ডিজিটাল সার্ভিস প্রোভাইডার। 
                আমরা বিশ্বাস করি প্রযুক্তি সবার কাছে সহজলভ্য হওয়া উচিত। আমাদের সুদক্ষ টিম আপনার প্রতিটি ডিজিটাল ও আইনি 
                প্রয়োজনে সর্বদা প্রস্তুত।
              </p>
              
              {/* Statistics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-12 md:mt-16">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all">
                  <div className="text-3xl md:text-4xl font-bold text-accent mb-1 md:mb-2">5+</div>
                  <div className="text-[10px] md:text-sm text-muted-foreground uppercase tracking-widest font-semibold">Years Exp.</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all">
                  <div className="text-3xl md:text-4xl font-bold text-accent mb-1 md:mb-2">2k+</div>
                  <div className="text-[10px] md:text-sm text-muted-foreground uppercase tracking-widest font-semibold">Clients</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all">
                  <div className="text-3xl md:text-4xl font-bold text-accent mb-1 md:mb-2">100%</div>
                  <div className="text-[10px] md:text-sm text-muted-foreground uppercase tracking-widest font-semibold">Support</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all">
                  <div className="text-3xl md:text-4xl font-bold text-accent mb-1 md:mb-2">24/7</div>
                  <div className="text-[10px] md:text-sm text-muted-foreground uppercase tracking-widest font-semibold">Availability</div>
                </div>
              </div>
            </div>

            {/* Customer Reviews Section */}
            <TestimonialsSection />
          </div>
          
          {/* Visual Elements */}
          <div className="absolute top-1/2 left-0 w-48 md:w-64 h-48 md:h-64 bg-primary/10 blur-[80px] md:blur-[100px] rounded-full -translate-x-1/2" />
          <div className="absolute bottom-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-accent/10 blur-[80px] md:blur-[120px] rounded-full translate-x/3" />
        </section>

        <TeamSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
