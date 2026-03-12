
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, initiateAnonymousSignIn } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Lock } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // প্রোটোটাইপ হার্ডকোডেড ক্রেডেনশিয়াল চেক (admin / password)
    if (username === "admin" && password === "password") {
      setError("");
      
      // ফায়ারবেসে অ্যানোনিমাসলি লগইন করা হচ্ছে যাতে সিকিউরিটি রুলস পারমিশন পায়
      if (auth) {
        initiateAnonymousSignIn(auth);
      }
      
      // সামান্য ডিলে দিয়ে রিডাইরেক্ট করা হচ্ছে যাতে ইউজার সেশন সেট হতে পারে
      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 500);
    } else {
      setError("ভুল ইউজারনেম অথবা পাসওয়ার্ড।");
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 px-4">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      
      <Card className="w-full max-w-md border-white/5 bg-card/50 backdrop-blur-xl shadow-2xl relative">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-accent/20 blur-3xl rounded-full" />
        
        <CardHeader className="space-y-1 text-center pt-8">
          <div className="mx-auto w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-4 border border-accent/20">
            <Lock className="w-6 h-6 text-accent" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">এডমিন লগইন</CardTitle>
          <p className="text-sm text-muted-foreground">ড্যাশবোর্ডে প্রবেশ করতে আপনার তথ্য দিন</p>
        </CardHeader>
        
        <CardContent className="p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center animate-shake">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">ইউজারনেম</label>
              <Input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-white/5 border-white/10 h-12 focus:border-accent/50"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">পাসওয়ার্ড</label>
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/5 border-white/10 h-12 focus:border-accent/50"
                required
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-bold transition-all mt-4"
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "লগইন করুন"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
