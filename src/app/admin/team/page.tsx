
"use client";

import { useState } from "react";
import { useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

export default function TeamPage() {
  const firestore = useFirestore();
  const [newName, setNewName] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newImage, setNewImage] = useState("");

  const teamQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "team");
  }, [firestore]);

  const { data: team, isLoading } = useCollection(teamQuery);

  const addMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !newName) return;

    addDocumentNonBlocking(collection(firestore, "team"), {
      fullName: newName,
      title: newTitle,
      company: "Jononi Computer",
      imageUrl: newImage || "https://picsum.photos/seed/user/200/200",
      order: team?.length || 0,
    });

    setNewName("");
    setNewTitle("");
    setNewImage("");
  };

  const deleteMember = (id: string) => {
    if (!confirm("এই মেম্বারকে রিমুভ করতে চান?")) return;
    deleteDocumentNonBlocking(doc(firestore, "team", id));
  };

  if (isLoading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">টিম ম্যানেজমেন্ট</h1>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Plus className="w-5 h-5" /> নতুন মেম্বার যোগ করুন
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={addMember} className="grid md:grid-cols-3 gap-4">
            <Input placeholder="নাম (যেমন: Antor Ray)" value={newName} onChange={(e) => setNewName(e.target.value)} required />
            <Input placeholder="পদবী (যেমন: Owner & Dev)" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
            <Input placeholder="ছবির লিংক (ঐচ্ছিক)" value={newImage} onChange={(e) => setNewImage(e.target.value)} />
            <Button type="submit" className="md:col-span-3">টিমে যুক্ত করুন</Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team?.map((member) => (
          <Card key={member.id} className="overflow-hidden group">
            <div className="aspect-square relative bg-muted">
              <Image src={member.imageUrl} alt={member.fullName} fill className="object-cover" />
            </div>
            <CardHeader className="text-center p-4">
              <CardTitle className="text-xl">{member.fullName}</CardTitle>
              <p className="text-sm text-accent font-bold uppercase">{member.title}</p>
            </CardHeader>
            <CardFooter className="justify-center p-4 border-t">
              <Button variant="destructive" size="sm" onClick={() => deleteMember(member.id)}>
                <Trash2 className="w-4 h-4 mr-2" /> রিমুভ করুন
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
