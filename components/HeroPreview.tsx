'use client';

import { useState } from 'react';
import { BadgeCheck, Instagram, Youtube, Globe, Twitter, ShoppingBag, ExternalLink, ArrowRight } from 'lucide-react';
import OrderWhatsAppModal from '@/components/OrderWhatsAppModal';
import { CreatorProfile, ProductItem } from '@/types';

const DEMO_CREATOR: CreatorProfile = {
  id: 'p-demo',
  userId: 'u-demo',
  name: 'Alex Morgan',
  username: 'alexmorgan',
  bio: 'Digital creator & entrepreneur helping creators build scalable online micro-businesses.',
  category: 'Creator',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  whatsappNumber: '919876543210',
  verified: true,
  socialLinks: {},
  theme: {
    mode: 'light',
    primaryColor: '#2563EB',
    accentColor: '#0D9488',
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
    buttonStyle: 'soft',
    fontFamily: 'jakarta',
    backgroundStyle: 'solid',
  },
  isPublic: true,
  searchIndexable: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const DEMO_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-demo-1',
    profileId: 'p-demo',
    name: 'Creator Starter Kit',
    description: '50+ reel hooks, caption templates, bio formulas & monetization checklists.',
    price: 299,
    currency: 'INR',
    productType: 'Resource',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    featured: true,
    active: true,
    viewsCount: 1200,
    buyClicksCount: 180,
    ordersCount: 42,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-demo-2',
    profileId: 'p-demo',
    name: 'Instagram Template Bundle',
    description: '30 customizable Canva templates designed to boost follower conversion.',
    price: 199,
    currency: 'INR',
    productType: 'Template',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
    featured: true,
    active: true,
    viewsCount: 890,
    buyClicksCount: 120,
    ordersCount: 28,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function HeroPreview() {
  const creator = DEMO_CREATOR;
  const products = DEMO_PRODUCTS;
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <div className="relative mx-auto max-w-sm sm:max-w-md w-full">
      {/* Decorative Glow background */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500 rounded-3xl blur-xl opacity-25 animate-pulse-subtle" />

      {/* Profile Card Container */}
      <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-6 sm:p-7 space-y-6 text-slate-900 transition-all">
        
        {/* Floating Verified Badge Ribbon */}
        <div className="absolute top-4 right-4 bg-teal-50 border border-teal-200/80 px-2.5 py-1 rounded-full text-[11px] font-bold text-teal-700 flex items-center gap-1 shadow-xs">
          <BadgeCheck className="w-3.5 h-3.5 text-teal-600 fill-teal-100" />
          <span>CreatorPort Verified</span>
        </div>

        {/* Creator Header */}
        <div className="flex flex-col items-center text-center space-y-3 pt-2">
          <div className="relative group">
            <img
              src={creator.avatarUrl}
              alt={creator.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-blue-500/10 shadow-md"
            />
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center">
              <span className="w-2 h-2 bg-white rounded-full animate-ping" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1.5">
              <h3 className="font-extrabold text-xl text-slate-900 tracking-tight">{creator.name}</h3>
              <BadgeCheck className="w-5 h-5 text-blue-600 fill-blue-50" />
            </div>
            <p className="text-xs font-semibold text-blue-600 tracking-wide uppercase mt-0.5">
              Digital Creator • Designer • Entrepreneur
            </p>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
            {creator.bio}
          </p>

          {/* Social Icons Bar */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-blue-600 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-rose-600 transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://alexmorgan.design"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-teal-600 transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="space-y-2.5">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
            Featured Links
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="w-full px-4 py-3 rounded-2xl bg-slate-50 hover:bg-blue-50/80 border border-slate-200/80 hover:border-blue-200 text-sm font-semibold text-slate-800 hover:text-blue-700 flex items-center justify-between transition-all group"
          >
            <span className="flex items-center gap-2.5">
              <span>📸 Follow on Instagram</span>
            </span>
            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="w-full px-4 py-3 rounded-2xl bg-slate-50 hover:bg-rose-50/80 border border-slate-200/80 hover:border-rose-200 text-sm font-semibold text-slate-800 hover:text-rose-700 flex items-center justify-between transition-all group"
          >
            <span className="flex items-center gap-2.5">
              <span>▶ Subscribe on YouTube</span>
            </span>
            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-rose-600 transition-colors" />
          </a>
        </div>

        {/* Featured Products Section */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-teal-600" /> My Digital Products
            </span>
            <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
              WhatsApp Checkout
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 flex flex-col justify-between hover:border-teal-300 transition-all hover:shadow-md group"
              >
                <div>
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-full h-24 object-cover rounded-xl border border-slate-200 mb-2.5"
                  />
                  <h4 className="font-bold text-xs text-slate-900 line-clamp-1 group-hover:text-teal-700 transition-colors">
                    {p.name}
                  </h4>
                  <div className="text-xs font-extrabold text-teal-700 my-1">
                    ₹{p.price}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProduct(p)}
                  className="w-full mt-2 py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  Buy Now
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer branding tag */}
        <div className="pt-2 text-center text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1 border-t border-slate-100">
          Powered by <span className="font-bold text-slate-700">CreatorPort.com</span>
        </div>

      </div>

      {/* Interactive WhatsApp Order Modal */}
      {selectedProduct && (
        <OrderWhatsAppModal
          product={selectedProduct}
          creator={creator}
          isOpen={Boolean(selectedProduct)}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
