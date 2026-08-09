'use client';

import Link from 'next/link';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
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
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Your Creator. Your Brand. Your Port.<br />
              The all-in-one link-in-bio & digital product showcase platform built for modern digital creators, designers, and entrepreneurs.
            </p>
            <div className="pt-2 text-xs text-slate-500 flex items-center gap-1">
              Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5" /> for creators worldwide
            </div>
          </div>

          {/* Col 1: Platform */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/discover" className="hover:text-white transition-colors">Discover Creators</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            </ul>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/discover?category=Creator" className="hover:text-white transition-colors">Digital Creators</Link></li>
              <li><Link href="/discover?category=Designer" className="hover:text-white transition-colors">Designers & Artists</Link></li>
              <li><Link href="/discover?category=Developer" className="hover:text-white transition-colors">Developers & Tech</Link></li>
              <li><Link href="/discover?category=Educator" className="hover:text-white transition-colors">Educators & Coaches</Link></li>
            </ul>
          </div>

          {/* Col 3: Account & Admin */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Account</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/login" className="hover:text-white transition-colors">Log In</Link></li>
              <li><Link href="/signup" className="hover:text-white transition-colors">Create CreatorPort</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Creator Dashboard</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CreatorPort, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">WhatsApp Orders FAQ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
