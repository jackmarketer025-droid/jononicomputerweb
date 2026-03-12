
"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, ShoppingCart, Users, Image as ImageIcon, LogOut } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { label: 'ড্যাশবোর্ড', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'অর্ডারসমূহ', href: '/admin/orders', icon: ShoppingCart },
    { label: 'টিম মেম্বার', href: '/admin/team', icon: Users },
    { label: 'ওয়ার্ক শোকেস', href: '/admin/banner', icon: ImageIcon },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground">
      <aside className="w-64 bg-card border-r flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <span className="text-accent">JONONI</span> ADMIN
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                pathname === item.href 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "hover:bg-white/5 text-muted-foreground hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-colors">
            <LogOut className="w-5 h-5" />
            লগআউট
          </Link>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-slate-950/20">
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
