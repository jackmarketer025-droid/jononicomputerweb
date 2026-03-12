
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Textarea } from "./ui/textarea";
import { useFirestore, useUser, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  name: z.string().min(1, "অনুগ্রহ করে আপনার নাম লিখুন"),
  phone: z.string().min(11, "অনুগ্রহ করে আপনার ১১ সংখ্যার ফোন নম্বর লিখুন"),
  facebookPage: z.string().url("অনুগ্রহ করে একটি সঠিক ফেসবুক পেজের লিংক দিন"),
  businessDetails: z.string().min(10, "অনুগ্রহ করে আপনার ব্যবসা সম্পর্কে কিছু লিখুন"),
});

export function OrderForm({
  children,
  package: pkg,
}: {
  children: React.ReactNode;
  package: { name: string };
}) {
  const firestore = useFirestore();
  const { user } = useUser();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      facebookPage: "",
      businessDetails: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!firestore) return;

    const orderData = {
      packageName: pkg.name,
      customerName: values.name,
      customerPhone: values.phone,
      facebookPageLink: values.facebookPage,
      businessDetails: values.businessDetails,
      orderDateTime: new Date().toISOString(),
      status: "Pending",
      ownerUid: user?.uid || "anonymous",
    };

    const ordersRef = collection(firestore, "orders");
    addDocumentNonBlocking(ordersRef, orderData);
    
    // Redirect to payment page
    router.push("/payment");
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>অর্ডার - {pkg.name}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>আপনার নাম</FormLabel>
                  <FormControl>
                    <Input placeholder="আপনার নাম" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>আপনার ফোন নাম্বার</FormLabel>
                  <FormControl>
                    <Input placeholder="আপনার ফোন নাম্বার" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="facebookPage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>আপনার ফেসবুক পেজের লিংক</FormLabel>
                  <FormControl>
                    <Input placeholder="ফেসবুক পেজের লিংক" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="businessDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>আপনার বিজনেসের ডিটেইলস</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="আপনার বিজনেসের ডিটেইলস"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              পেমেন্ট করুন
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
