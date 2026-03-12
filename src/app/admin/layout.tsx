"use client";
import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, ShoppingCart, Users, Image as ImageIcon, LogOut, Loader2 } from 'lucide-react';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  useEffect(() => {
    // নিরাপত্তা নিশ্চিত করতে: যদি ইউজার লগইন না থাকে এবং লগইন পেজে না থাকে, তবে রিডাইরেক্ট করো
    if (!isUserLoading && !user && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [user, isUserLoading, pathname, router]);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/admin/login');
    }
  };

  // লগইন পেজের জন্য আলাদা ভিউ
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // লোডিং অবস্থায় স্পিনার দেখানো
  if (isUserLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-accent mb-4" />
        <p className="text-muted-foreground animate-pulse">নিরাপত্তা যাচাই করা হচ্ছে...</p>
      </div>
    );
  }

  // যদি ইউজার লগইন না থাকে, তবে কন্টেন্ট দেখাবে না
  if (!user) return null;

  const navItems = [
    { label: 'ড্যাশবোর্ড', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'অর্ডারসমূহ', href: '/admin/orders', icon: ShoppingCart },
    { label: 'টিম মেম্বার', href: '/admin/team', icon: Users },
    { label: 'ওয়ার্ক শোকেস', href: '/admin/banner', icon: ImageIcon },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground font-body">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-white/5 flex flex-col">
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
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm",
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

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-colors text-sm font-bold"
          >
            <LogOut className="w-5 h-5" />
            লগআউট
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto bg-slate-950/20">
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}