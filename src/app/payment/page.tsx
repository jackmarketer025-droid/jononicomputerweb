
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Image from "next/image";

const paymentSchema = z.object({
  paymentMethod: z.enum(["bkash", "nagad"], {
    required_error: "আপনাকে একটি পেমেন্ট মেথড বেছে নিতে হবে।",
  }),
  transactionId: z.string().min(1, "অনুগ্রহ করে লেনদেনের আইডি লিখুন"),
});

export default function PaymentPage() {
  const form = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
  });

  function onSubmit(data: z.infer<typeof paymentSchema>) {
    // TODO: Process payment and redirect to confirmation page
    console.log(data);
    window.location.href = "/confirmation";
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">পেমেন্ট</h1>

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Payment Instructions */}
        <div className="bg-white/5 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">কিভাবে পেমেন্ট করবেন</h2>
          <p className="text-muted-foreground mb-6">
            অনুগ্রহ করে নিচের নির্দেশনাগুলো অনুসরণ করে আপনার পেমেন্ট সম্পন্ন করুন:
          </p>
          <div className="space-y-4">
            <div>
              <h3 className="font-bold flex items-center gap-2 mb-2">
                <Image src="https://res.cloudinary.com/dd3eekw7h/image/upload/v1773092355/bkash_logo_kn5ayr.png" alt="bKash" width={100} height={40} />
              </h3>
              <p>এই নম্বরে টাকা পাঠান: <strong>01720296485</strong> (পার্সোনাল)</p>
            </div>
            <div className="border-t border-white/10 my-4"></div>
            <div>
              <h3 className="font-bold flex items-center gap-2 mb-2">
                <Image src="https://res.cloudinary.com/dd3eekw7h/image/upload/v1773092361/nagad_logo_mycmle.png" alt="Nagad" width={100} height={40} />
              </h3>
              <p>এই নম্বরে টাকা পাঠান: <strong>01720296485</strong> (পার্সোনাল)</p>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white/5 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6 text-center">পেমেন্ট তথ্য</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-lg">পেমেন্ট মেথড</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="bkash" />
                          </FormControl>
                          <FormLabel className="font-normal">বিকাশ</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="nagad" />
                          </FormControl>
                          <FormLabel className="font-normal">নগদ</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="transactionId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">ট্রানজেকশন আইডি</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="লেনদেনের ট্রানজেকশন আইডি দিন"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full h-12 text-lg font-bold">
                অর্ডার কনফার্ম করুন
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
