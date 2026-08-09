'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Sparkles,
  LayoutDashboard,
  User,
  Link2,
  ShoppingBag,
  ShoppingCart,
  Users,
  BarChart3,
  Palette,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  BadgeCheck,
} from 'lucide-react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { signOutUser } from '@/lib/firebase/auth';

const NAV_ITEMS = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Profile', href: '/dashboard/profile', icon: User },
  { label: 'Links', href: '/dashboard/links', icon: Link2 },
  { label: 'Products', href: '/dashboard/products', icon: ShoppingBag },
  { label: 'Orders', href: '/dashboard/orders', icon: ShoppingCart },
  { label: 'Customers', href: '/dashboard/customers', icon: Users },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Appearance', href: '/dashboard/appearance', icon: Palette },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeProfile } = useCreatorStore();

  const handleLogout = async () => {
    try {
      await signOutUser();
    } catch (err) {
      console.error('Logout error:', err);
    }
    store.setCurrentUser(null);
    router.push('/login');
  };

  const username = activeProfile?.username || 'alexmorgan';

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row font-jakarta">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-emerald-500 p-0.5">
            <div className="w-full h-full bg-slate-900 rounded-[6px] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            </div>
          </div>
          <span className="font-outfit font-extrabold text-lg text-white">CreatorPort</span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop & Mobile Sidebar */}
      <aside
        className={`fixed md:sticky top-0 z-30 h-screen w-64 bg-slate-900 text-slate-300 flex flex-col justify-between p-5 border-r border-slate-800 transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          
          {/* Logo */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 via-teal-600 to-emerald-500 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                </div>
              </div>
              <span className="font-outfit font-extrabold text-xl tracking-tight text-white">
                Creator<span className="text-blue-500">Port</span>
              </span>
            </Link>
          </div>

          {/* Active Profile Info Box */}
          {activeProfile && (
            <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <div className="flex items-center gap-2.5">
                <img
                  src={activeProfile.avatarUrl}
                  alt={activeProfile.name}
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-700"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <h4 className="font-bold text-white text-xs truncate">{activeProfile.name}</h4>
                    {activeProfile.verified && <BadgeCheck className="w-3.5 h-3.5 text-blue-400" />}
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium truncate">@{username}</p>
                </div>
              </div>

              <Link
                href={`/${username}`}
                target="_blank"
                className="w-full py-1.5 px-2.5 rounded-lg bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View Public Profile</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

        </div>

        {/* Footer Sidebar Actions */}
        <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-rose-400 hover:bg-rose-950/40 font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>

      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full min-w-0">
        {children}
      </main>

    </div>
  );
}
