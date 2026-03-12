"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";

/**
 * /admin রুটে আসলে এটি অটোমেটিক ড্যাশবোর্ড বা লগইন পেজে পাঠিয়ে দেবে
 */
export default function AdminPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading) {
      if (user) {
        router.push("/admin/dashboard");
      } else {
        router.push("/admin/login");
      }
    }
  }, [user, isUserLoading, router]);

  return null;
}