'use client';

import { motion } from 'framer-motion';
import {
  Check,
  Zap,
  Star,
  Crown,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { OrderForm } from './OrderForm';

const packages = [
  {
    name: 'Silver Package',
    nameBn: 'সিলভার প্যাকেজ - স্টার্টার',
    price: '৳ ২,৫০০',
    duration: '/ মাস',
    description:
      'যারা অল্প বাজেটে নতুন ব্যবসা শুরু করতে চাচ্ছেন তাদের জন্য পারফেক্ট।',
    targeting: 'বেসিক অডিয়েন্স টার্গেটিং',
    features: [
      '১টি প্রফেশনাল অ্যাড ক্যাম্পেইন সেটআপ',
      'সঠিক কী-ওয়ার্ড ও অডিয়েন্স রিসার্চ',
      'বাজেট ম্যানেজমেন্ট ও অপ্টিমাইজেশন',
      'সংশোধন: ১ বার',
    ],
    icon: <Zap className="w-6 h-6 text-slate-400" />,
    popular: false,
    color: 'border-slate-500/20',
  },
  {
    name: 'Gold Package',
    nameBn: 'গোল্ড প্যাকেজ - গ্রোথ',
    price: '৳ ৬,০০০',
    duration: '/ মাস',
    description: 'বিজনেসের সেলস এবং রিচ দ্রুত বৃদ্ধি করার জন্য সেরা সমাধান।',
    targeting: 'অ্যাডভান্সড ডেমোগ্রাফিক ও বিহেভিয়ার টার্গেটিং',
    features: [
      '২-৩টি অ্যাড ভ্যারিয়েশন (A/B Testing)',
      'ফেসবুক পিক্সেল ও ডাটা ট্র্যাকিং সেটআপ',
      'অ্যাড কন্টেন্ট ও হেডলাইন রাইটিং',
      'সাপ্তাহিক পারফরম্যান্স রিপোর্ট',
      'সংশোধন: ৩ বার',
    ],
    icon: <Star className="w-6 h-6 text-accent" />,
    popular: true,
    color: 'border-accent/50',
  },
  {
    name: 'Premium Package',
    nameBn: 'প্রিমিয়াম প্যাকেজ - এক্সপার্ট',
    price: '৳ ১২,০০০',
    duration: '/ মাস',
    description:
      'পুরো সোশ্যাল মিডিয়া প্রেজেন্সকে একটি ব্র্যান্ডে রূপান্তর করার জন্য।',
    targeting: 'রিটার্গেটিং ও কাস্টম লুকে-অ্যালাইক (LAL)',
    features: [
      'সম্পূর্ণ সেলস ফানেল (Sales Funnel) তৈরি',
      'কনভার্সন ট্র্যাকিং ও কাস্টম ইভেন্ট সেটআপ',
      'প্রতিযোগী অ্যানালাইসিস ও স্ট্র্যাটেজি',
      '২৪/৭ ভিআইপি সাপোর্ট',
      'সংশোধন: আনলিমিটেড',
    ],
    icon: <Crown className="w-6 h-6 text-primary" />,
    popular: false,
    color: 'border-primary/40',
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-20 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            Marketing Excellence
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-6xl font-bold mb-6"
          >
            ফেসবুক মার্কেটিং ও <span className="text-accent">বুস্টিং প্যাকেজ</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base"
          >
            আপনার বিজনেসের ধরণ অনুযায়ী সেরা প্যাকেজটি বেছে নিন এবং আপনার বিক্রয়
            বৃদ্ধি করুন।
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative glass-card p-8 rounded-[2.5rem] border ${pkg.color} flex flex-col h-full group`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-accent text-accent-foreground px-4 py-1 rounded-full font-bold shadow-lg shadow-accent/20">
                    MOST POPULAR
                  </Badge>
                </div>
              )}

              <div className="mb-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {pkg.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{pkg.name}</h3>
                <p className="text-accent text-sm font-semibold mb-4">
                  {pkg.nameBn}
                </p>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold text-white">{pkg.price}</span>
                  <span className="text-muted-foreground">{pkg.duration}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              <div className="space-y-6 flex-grow">
                <div className="pt-6 border-t border-white/5">
                  <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-3">
                    Targeting Strategy
                  </p>
                  <p className="text-xs font-medium text-white/80">
                    {pkg.targeting}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-3">
                    What's Included
                  </p>
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-accent/20 rounded-full p-0.5">
                        <Check className="w-3 h-3 text-accent" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <OrderForm package={pkg}>
                <motion.div
                  className="w-full mt-10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <Button
                    className="w-full h-12 rounded-xl font-bold bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    অর্ডার করুন
                  </Button>
                </motion.div>
              </OrderForm>
            </motion.div>
          ))}
        </div>

        {/* Note Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 max-w-3xl mx-auto p-6 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-4"
        >
          <AlertCircle className="w-6 h-6 text-accent shrink-0 mt-1" />
          <div className="text-sm md:text-base text-muted-foreground">
            <p className="font-bold text-white mb-1">বিশেষ দ্রষ্টব্য:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                অ্যাড কস্ট (ডলার খরচ) ক্লায়েন্টকে আলাদাভাবে বহন করতে হবে।
              </li>
              <li>মাসিক পেমেন্ট অগ্রিম পরিশোধযোগ্য।</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
