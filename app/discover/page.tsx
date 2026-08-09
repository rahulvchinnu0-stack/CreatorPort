'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, BadgeCheck, Sparkles, ExternalLink, ArrowRight, Filter } from 'lucide-react';
import { store } from '@/lib/store';
import { CreatorCategory } from '@/types';

const CATEGORIES: (CreatorCategory | 'All')[] = [
  'All',
  'Creator',
  'Designer',
  'Developer',
  'Entrepreneur',
  'Educator',
  'Influencer',
  'Freelancer',
  'Artist',
  'Business',
];

export default function DiscoverPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const allProfiles = store.getProfiles();

  const filteredProfiles = allProfiles.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.username.toLowerCase().includes(search.toLowerCase()) ||
      p.bio.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-jakarta">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Explore Top Creators</span>
            </div>
            <h1 className="font-outfit font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight">
              Discover CreatorPorts
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              Explore profiles, digital kits, templates, and courses from verified creators.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="space-y-6 max-w-4xl mx-auto">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, @username, or keywords (e.g. Figma, Next.js, Instagram)..."
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-base"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider pr-2">
                <Filter className="w-3.5 h-3.5" /> Category:
              </div>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Creators Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfiles.map((creator) => {
              const products = store.getProducts(creator.id);
              return (
                <div
                  key={creator.id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-6 flex flex-col justify-between hover:border-blue-300 transition-all hover:shadow-xl group"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={creator.avatarUrl}
                          alt={creator.name}
                          className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-100 shadow-sm"
                        />
                        <div>
                          <div className="flex items-center gap-1">
                            <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                              {creator.name}
                            </h3>
                            {creator.verified && (
                              <BadgeCheck className="w-4 h-4 text-blue-600 fill-blue-50" />
                            )}
                          </div>
                          <span className="text-xs text-slate-500 font-medium">@{creator.username}</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                        {creator.category}
                      </span>
                    </div>

                    {/* Bio */}
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {creator.bio}
                    </p>

                    {/* Products Preview Pills */}
                    {products.length > 0 && (
                      <div className="pt-2 border-t border-slate-100 space-y-1.5">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          Digital Products ({products.length}):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {products.slice(0, 2).map((prod) => (
                            <span
                              key={prod.id}
                              className="text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md truncate max-w-[160px]"
                            >
                              {prod.name} (₹{prod.price})
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer Action */}
                  <div className="pt-6">
                    <Link
                      href={`/${creator.username}`}
                      className="w-full py-2.5 px-4 rounded-xl font-bold text-sm text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-1.5 group-hover:shadow-md"
                    >
                      Visit CreatorPort
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProfiles.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3 max-w-md mx-auto">
              <p className="text-slate-500 text-sm">No creators found matching your query &quot;{search}&quot;.</p>
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 font-bold text-xs hover:bg-blue-100 transition-colors"
              >
                Clear Search & Filters
              </button>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
