
"use client";

import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import Link from "next/link";

export default function ConfirmationPage() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
      <Clock className="w-24 h-24 text-yellow-500 mb-6" />
      <h1 className="text-4xl font-bold mb-4">পেমেন্ট রিসিভ হয়েছে</h1>
      <p className="text-lg text-muted-foreground mb-8 max-w-lg">
        আপনার পেমেন্ট ভেরিফিকেশন পেন্ডিং আছে। পেমেন্ট এর পর সাপোর্ট এ কথা বলুন।
      </p>
      <Link href="/">
        <Button>হোমপেজে ফিরে যান</Button>
      </Link>
    </div>
  );
}
