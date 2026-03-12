
"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection } from "firebase/firestore"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

export function TeamSection() {
  const { firestore } = useFirestore() ? { firestore: useFirestore() } : { firestore: null };
  
  const teamQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "team");
  }, [firestore]);

  const { data: team, isLoading } = useCollection(teamQuery);

  if (isLoading) return null; // Or a simple skeleton

  // Fallback data if collection is empty
  const displayTeam = (team && team.length > 0) ? team : [
    {
      id: "1",
      fullName: "Antor Ray",
      title: "Owner & Dev",
      company: "Jononi Computer",
      imageUrl: "https://picsum.photos/seed/antor/300/300",
      color: "bg-green-500",
    },
    {
      id: "2",
      fullName: "LIMON SHAH",
      title: "Dev",
      company: "Jononi Computer",
      imageUrl: "https://picsum.photos/seed/limon/300/300",
      color: "bg-blue-500",
    },
    {
      id: "3",
      fullName: "SAMIM SHAH",
      title: "Dev",
      company: "Jononi Computer",
      imageUrl: "https://picsum.photos/seed/samim/300/300",
      color: "bg-purple-500",
    },
  ];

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
          {displayTeam.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                transition: { type: "spring", stiffness: 400, damping: 10 }
              }}
              className="relative group cursor-pointer"
            >
              <div className="bg-[#1a233a]/60 backdrop-blur-sm rounded-[2.5rem] p-8 pt-24 text-center border border-white/5 group-hover:border-accent/30 transition-all duration-500 shadow-xl group-hover:shadow-accent/10 h-full flex flex-col justify-center">
                
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 md:w-36 md:h-36">
                  <div className="relative w-full h-full">
                    <div className="absolute -inset-1 rounded-full border-2 border-dashed border-accent/40 group-hover:rotate-180 transition-transform duration-1000" />
                    <div className="absolute inset-0 rounded-full overflow-hidden bg-slate-800 border-4 border-[#1a233a] shadow-inner">
                      <Image
                        src={member.imageUrl || "/placeholder.jpg"}
                        alt={member.fullName}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                    {member.fullName}
                  </h4>
                  
                  <div className="flex flex-col items-center gap-1">
                    <p className="text-accent text-sm font-bold uppercase tracking-widest">
                      {member.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", member.color || "bg-accent")} />
                      <p className="text-muted-foreground text-[10px] md:text-xs font-medium uppercase tracking-tighter">
                        {member.company || "Jononi Computer"}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 mt-4">
                    <p className="text-[9px] font-black tracking-[0.2em] text-white/30 group-hover:text-accent transition-colors">
                      -- JONONI COMPUTER --
                    </p>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
