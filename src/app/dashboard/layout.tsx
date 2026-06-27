'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, FileText, Download, Receipt, ShoppingBag, HelpCircle, User, LogOut,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/reports', label: 'My Reports', icon: FileText },
  { href: '/dashboard/downloads', label: 'Downloads', icon: Download },
  { href: '/dashboard/invoices', label: 'Invoices', icon: Receipt },
  { href: '/dashboard/orders', label: 'Order History', icon: ShoppingBag },
  { href: '/dashboard/support', label: 'Support', icon: HelpCircle },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/me', { method: 'DELETE' });
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border h-16 flex items-center px-4 sm:px-6">
        <Link href="/" className="font-heading text-lg text-primary mr-8">
          Find<span className="text-accent">Baby</span>Names
        </Link>
        <div className="flex-1" />
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-body hover:text-primary">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      <div className="max-w-6xl mx-auto flex">
        <aside className="hidden md:block w-56 shrink-0 border-r border-border min-h-[calc(100vh-4rem)] p-4">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors',
                  pathname === item.href
                    ? 'bg-accent/10 text-accent font-semibold'
                    : 'text-body hover:bg-card hover:text-primary'
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
