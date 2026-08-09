'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroPreview from '@/components/HeroPreview';
import {
  Sparkles,
  ArrowRight,
  Globe,
  Share2,
  ShoppingBag,
  MessageSquare,
  BarChart3,
  Palette,
  CheckCircle2,
  Users,
  Check,
  Zap,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-jakarta">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/50">
        
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-mesh-pattern opacity-40 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Next-Gen Creator & Link-in-Bio Platform</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-outfit font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.12]">
                Everything you create.{' '}
                <span className="bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
                  One powerful profile.
                </span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Create your personal <strong className="text-slate-800 font-semibold">CreatorPort</strong>, share your links, showcase digital products, and accept direct orders from your audience on WhatsApp — all from one beautiful page.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/signup"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 text-base active:scale-95"
                >
                  Create your CreatorPort
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/discover"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 shadow-sm transition-all flex items-center justify-center gap-2 text-base"
                >
                  <Users className="w-5 h-5 text-teal-600" />
                  Explore Creators
                </Link>
              </div>

              {/* Key Trust Stats */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Instant WhatsApp checkout
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 100% Zero sales commissions
                </div>
              </div>

            </div>

            {/* Right Interactive Profile Preview Column */}
            <div className="lg:col-span-5 flex justify-center">
              <HeroPreview />
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Built for Modern Creators
            </span>
            <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Powerful tools to turn followers into customers
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              CreatorPort gives you complete control over your brand identity, links, products, and audience relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all hover:shadow-lg space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-outfit font-bold text-xl text-slate-900">One Beautiful Profile</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Create a stunning, responsive bio link page that represents your brand across Instagram, YouTube, TikTok, and Twitter.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all hover:shadow-lg space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Share2 className="w-6 h-6" />
              </div>
              <h3 className="font-outfit font-bold text-xl text-slate-900">Share Every Important Link</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bring your social profiles, websites, latest videos, newsletter signups, and community links together in one place.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all hover:shadow-lg space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-outfit font-bold text-xl text-slate-900">Showcase Your Products</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Display digital ebooks, Canva templates, Figma kits, software tools, and courses directly on your profile.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all hover:shadow-lg space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-outfit font-bold text-xl text-slate-900">WhatsApp Orders</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers order products via WhatsApp without complex gateway fees or technical setups.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all hover:shadow-lg space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="font-outfit font-bold text-xl text-slate-900">Creator Analytics</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Understand profile views, top clicked links, product views, and customer inquiries with real-time charts.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all hover:shadow-lg space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="font-outfit font-bold text-xl text-slate-900">Make It Yours</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customize colors, fonts, button corner radii, custom backgrounds, and brand aesthetics with live preview.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 bg-teal-950/80 px-3 py-1 rounded-full border border-teal-800">
              3 Simple Steps
            </span>
            <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Get your CreatorPort up in under 2 minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-8 space-y-4 relative">
              <div className="text-5xl font-outfit font-extrabold text-blue-500 opacity-60">01</div>
              <h3 className="font-bold text-xl text-white">Create your profile</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Sign up, pick your custom username (e.g. <span className="text-blue-400">creatorport.com/@yourname</span>), and set your bio and WhatsApp number.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-8 space-y-4 relative">
              <div className="text-5xl font-outfit font-extrabold text-teal-400 opacity-60">02</div>
              <h3 className="font-bold text-xl text-white">Add your content</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Add links to your social accounts and upload your digital products with prices, descriptions, and thumbnails.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-8 space-y-4 relative">
              <div className="text-5xl font-outfit font-extrabold text-emerald-400 opacity-60">03</div>
              <h3 className="font-bold text-xl text-white">Share everywhere</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Put your unique CreatorPort link in your Instagram bio, YouTube description, and WhatsApp status to start receiving orders.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Fair & Transparent
            </span>
            <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Simple plans for every creator stage
            </h2>
            <p className="text-slate-600 text-base">
              Start free, upgrade as your digital store grows. Zero hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Free Tier */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                  Starter Plan
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 font-outfit">₹0</span>
                  <span className="text-slate-500 text-sm">/ forever</span>
                </div>
                <p className="text-sm text-slate-600">Perfect for creators just starting to build their online bio link.</p>

                <ul className="space-y-3 text-sm text-slate-700 pt-2">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600" /> Unlimited bio links
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600" /> Up to 3 digital products
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600" /> Direct WhatsApp checkout
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600" /> Basic profile analytics
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600" /> Standard themes & fonts
                  </li>
                </ul>
              </div>

              <Link
                href="/signup"
                className="w-full py-3.5 rounded-2xl font-bold text-center bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors text-sm"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro Creator Tier */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 border-2 border-blue-500 space-y-6 shadow-xl relative flex flex-col justify-between">
              <div className="absolute -top-3.5 right-8 bg-gradient-to-r from-blue-600 to-teal-500 px-3.5 py-1 rounded-full text-xs font-bold text-white shadow-md flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-white" /> Popular
              </div>

              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold">
                  Pro Creator
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white font-outfit">₹299</span>
                  <span className="text-slate-400 text-sm">/ month</span>
                </div>
                <p className="text-sm text-slate-300">For ambitious creators selling templates, ebooks, and services.</p>

                <ul className="space-y-3 text-sm text-slate-200 pt-2">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-teal-400" /> Everything in Starter
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-teal-400" /> Unlimited digital products
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-teal-400" /> Priority WhatsApp order management
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-teal-400" /> Advanced analytics & customer CRM
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-teal-400" /> Verified badge & custom domain ready
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-teal-400" /> Zero transaction fees forever
                  </li>
                </ul>
              </div>

              <Link
                href="/signup?plan=pro"
                className="w-full py-3.5 rounded-2xl font-bold text-center bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30 transition-all text-sm"
              >
                Start 14-Day Free Trial
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-outfit font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Ready to port your audience into customers?
          </h2>
          <p className="text-base sm:text-xl text-blue-50 max-w-2xl mx-auto">
            Join thousands of creators using CreatorPort to build their brand, share links, and sell digital products over WhatsApp.
          </p>
          <div className="pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-slate-900 bg-white hover:bg-slate-100 shadow-2xl transition-all text-base active:scale-95"
            >
              Create your CreatorPort
              <ArrowRight className="w-5 h-5 text-blue-600" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
