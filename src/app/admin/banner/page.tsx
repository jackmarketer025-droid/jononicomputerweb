
"use client";

import { useState } from "react";
import { useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plus, Trash2, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

const categories = ["Branding", "Web Design", "Web Development", "Page Setup", "Digital Marketing"];

export default function WorkShowcaseAdmin() {
  const { firestore } = useFirestore() ? { firestore: useFirestore() } : { firestore: null };
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newImage, setNewImage] = useState("");

  const projectsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "projects");
  }, [firestore]);

  const { data: projects, isLoading } = useCollection(projectsQuery);

  const addProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !newTitle || !newCategory) return;

    addDocumentNonBlocking(collection(firestore, "projects"), {
      title: newTitle,
      category: newCategory,
      imageUrl: newImage || "https://picsum.photos/seed/project/600/400",
      createdAt: new Date().toISOString(),
    });

    setNewTitle("");
    setNewCategory("");
    setNewImage("");
  };

  const deleteProject = (id: string) => {
    if (!firestore || !confirm("আপনি কি নিশ্চিত এই প্রজেক্টটি রিমুভ করতে চান?")) return;
    deleteDocumentNonBlocking(doc(firestore, "projects", id));
  };

  if (isLoading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">ওয়ার্ক শোকেস ম্যানেজমেন্ট</h1>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Plus className="w-5 h-5" /> নতুন প্রজেক্ট যোগ করুন
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={addProject} className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input 
              placeholder="প্রজেক্ট টাইটেল" 
              value={newTitle} 
              onChange={(e) => setNewTitle(e.target.value)} 
              required 
            />
            <Select onValueChange={setNewCategory} value={newCategory} required>
              <SelectTrigger>
                <SelectValue placeholder="ক্যাটাগরি বেছে নিন" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input 
              placeholder="ছবির লিংক (ঐচ্ছিক)" 
              value={newImage} 
              onChange={(e) => setNewImage(e.target.value)} 
            />
            <Button type="submit">যোগ করুন</Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects?.map((project) => (
          <Card key={project.id} className="overflow-hidden group relative">
            <div className="aspect-[4/3] relative bg-muted">
              <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button variant="destructive" onClick={() => deleteProject(project.id)}>
                  <Trash2 className="w-4 h-4 mr-2" /> ডিলিট করুন
                </Button>
              </div>
            </div>
            <CardHeader className="p-4">
              <p className="text-accent text-[10px] font-bold uppercase tracking-widest">{project.category}</p>
              <CardTitle className="text-lg">{project.title}</CardTitle>
            </CardHeader>
          </Card>
        ))}
        {projects?.length === 0 && (
          <div className="col-span-full py-20 text-center text-muted-foreground border-2 border-dashed rounded-3xl">
            <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
            কোন প্রজেক্ট পাওয়া যায়নি। নতুন প্রজেক্ট যোগ করুন।
          </div>
        )}
      </div>
    </div>
  );
}
