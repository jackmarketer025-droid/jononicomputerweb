
"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const teamMembers = [
  {
    id: "arko",
    name: "ARKO",
    shortTitle: "Graphic Designer",
    image: PlaceHolderImages.find((img) => img.id === "user1")?.imageUrl,
    fullName: "Arko Debnath Turjo",
    fullTitle: "Senior Creative Designer",
    color: "bg-green-500",
    textColor: "text-blue-500",
  },
  {
    id: "redowan",
    name: "REDOWAN",
    shortTitle: "Graphic Designer",
    image: PlaceHolderImages.find((img) => img.id === "user2")?.imageUrl,
    fullName: "Redowan",
    fullTitle: "Graphic & Motion Designer",
    color: "bg-green-500",
    textColor: "text-blue-500",
  },
  {
    id: "abdullah",
    name: "Abdullah",
    shortTitle: "Graphic Designer",
    image: PlaceHolderImages.find((img) => img.id === "user3")?.imageUrl,
    fullName: "Abdullah",
    fullTitle: "Creative Designer",
    color: "bg-green-500",
    textColor: "text-blue-500",
  },
]

export function TeamSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-primary uppercase">Our Team</h2>
          <h3 className="text-4xl font-bold">Meet The Minds</h3>
          <p className="text-muted-foreground mt-2">
            The creative strategists, tech experts, and visionaries making it all happen.
          </p>
        </div>

        <Tabs defaultValue="arko" className="w-full">
          <TabsList className="grid w-full grid-cols-3 gap-4">
            {teamMembers.map((member) => (
              <TabsTrigger key={member.id} value={member.id} className="p-0">
                <div className="bg-card rounded-lg p-6 text-center shadow-lg w-full">
                  <div className="relative inline-block mb-4 rounded-full overflow-hidden group">
                    <Image
                      src={member.image || "/placeholder.jpg"}
                      alt={member.name}
                      width={120}
                      height={120}
                      className="rounded-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                    />
                     <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
                       Noon Code
                     </div>
                  </div>
                  <h4 className="text-xl font-bold">{member.name}</h4>
                  <p className="text-muted-foreground">{member.shortTitle}</p>
                  <p className="text-sm mt-2">--NEOHCODE.CO--</p>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {teamMembers.map((member) => (
            <TabsContent key={member.id} value={member.id}>
              <div className="bg-card rounded-lg p-6 text-center shadow-lg mt-8">
                <h4 className="text-2xl font-bold">{member.fullName}</h4>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <span className={`w-3 h-3 rounded-full ${member.color}`}></span>
                  <p className={`${member.textColor} font-semibold`}>{member.fullTitle}</p>
                </div>
                <div className={`w-24 h-1 ${member.textColor.replace('text-', 'bg-')} mx-auto mt-2`}></div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
