'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight, Lock, Mail, AlertCircle } from 'lucide-react';
import { store } from '@/lib/store';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isSupabaseConfigured() && supabase) {
      const { data, error: sbError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (sbError) {
        setError(sbError.message);
        setLoading(false);
        return;
      }
      if (data.user) {
        const username = data.user.user_metadata?.username || data.user.email?.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '') || 'user';
        const profileId = `p-${data.user.id}`;
        store.setCurrentUser({
          id: data.user.id,
          email: data.user.email || email,
          name: data.user.user_metadata?.full_name || email.split('@')[0],
          role: 'user',
          profileId,
          username,
        });
        router.push('/dashboard');
        return;
      }
    }

    // Dynamic Email-Based User Session
    setTimeout(() => {
      const cleanEmail = email.trim().toLowerCase();
      const userSlug = cleanEmail.split('@')[0].replace(/[^a-z0-9]/g, '') || 'user';
      const userId = `u-${userSlug}`;
      const profileId = `p-${userSlug}`;

      store.setCurrentUser({
        id: userId,
        email: cleanEmail || 'user@creatorport.com',
        name: cleanEmail ? cleanEmail.split('@')[0] : 'Creator',
        role: 'user',
        profileId,
        username: userSlug,
      });
      setLoading(false);
      router.push('/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4 py-12 font-jakarta">
      
      {/* Brand Header */}
      <Link href="/" className="flex items-center gap-2.5 mb-8 group">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-teal-600 to-emerald-500 p-0.5 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
          <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5 text-teal-400" />
          </div>
        </div>
        <span className="font-outfit font-extrabold text-2xl tracking-tight text-slate-900">
          Creator<span className="text-blue-600">Port</span>
        </span>
      </Link>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8 space-y-6">
        
        <div className="text-center space-y-1">
          <h1 className="font-outfit font-bold text-2xl text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-500">Log in to manage your links, products & orders</p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700">Password</label>
              <button
                type="button"
                onClick={() => alert('Demo Mode: Enter any password to log in.')}
                className="text-xs text-blue-600 hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Don&apos;t have a CreatorPort account?{' '}
          <Link href="/signup" className="font-bold text-blue-600 hover:underline">
            Create one for free
          </Link>
        </div>

      </div>
    </div>
  );
}
