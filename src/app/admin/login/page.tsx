"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, initiateAnonymousSignIn } from "@/firebase";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const auth = useAuth();

  const handleLogin = () => {
    // প্রোটোটাইপ হার্ডকোডেড ক্রেডেনশিয়াল চেক
    if (username === "admin" && password === "password") {
      setError("");
      
      // ফায়ারবেসে অ্যানোনিমাসলি লগইন করা হচ্ছে যাতে সিকিউরিটি রুলস পারমিশন পায়
      if (auth) {
        initiateAnonymousSignIn(auth);
      }
      
      router.push("/admin/dashboard");
    } else {
      setError("ভুল ইউজারনেম অথবা পাসওয়ার্ড।");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-background">
      <div className="w-full max-w-md p-8 space-y-6 rounded-lg shadow-md bg-card">
        <h1 className="text-2xl font-bold text-center text-foreground">এডমিন লগইন</h1>
        <div className="text-center text-muted-foreground text-sm">
          <p>লগইন তথ্য:</p>
          <p>ইউজারনেম: <strong>admin</strong> | পাসওয়ার্ড: <strong>password</strong></p>
        </div>
        {error && <p className="text-sm text-center text-destructive">{error}</p>}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="text-sm font-medium text-muted-foreground"
            >
              ইউজারনেম
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 mt-1 border rounded-md bg-input text-foreground border-border focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-muted-foreground"
            >
              পাসওয়ার্ড
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border rounded-md bg-input text-foreground border-border focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
        <button
          onClick={handleLogin}
          className="w-full px-4 py-2 text-white rounded-md bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring transition-colors"
        >
          লগইন
        </button>
      </div>
    </div>
  );
}
