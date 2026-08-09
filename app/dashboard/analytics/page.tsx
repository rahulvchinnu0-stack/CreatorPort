'use client';

import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { BarChart3, Eye, MousePointerClick, ShoppingBag, ShoppingCart, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const WEEKLY_DATA = [
  { day: 'Mon', profileViews: 240, linkClicks: 110, productViews: 80, orders: 4 },
  { day: 'Tue', profileViews: 320, linkClicks: 140, productViews: 120, orders: 8 },
  { day: 'Wed', profileViews: 450, linkClicks: 210, productViews: 180, orders: 12 },
  { day: 'Thu', profileViews: 380, linkClicks: 190, productViews: 150, orders: 9 },
  { day: 'Fri', profileViews: 590, linkClicks: 280, productViews: 230, orders: 18 },
  { day: 'Sat', profileViews: 720, linkClicks: 340, productViews: 290, orders: 24 },
  { day: 'Sun', profileViews: 890, linkClicks: 410, productViews: 360, orders: 31 },
];

export default function AnalyticsPage() {
  const { activeProfile, isLoaded } = useCreatorStore();

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading profile analytics...</div>;
  }

  const links = store.getLinks(activeProfile.id);
  const products = store.getProducts(activeProfile.id);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            Analytics & Insights
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Real-time breakdown of traffic sources, top clicked links, and product conversion rates.
          </p>
        </div>

        <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
          Last 30 Days
        </span>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <h3 className="font-outfit font-bold text-lg text-slate-900">Weekly Traffic Breakdown</h3>
        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={WEEKLY_DATA}>
              <defs>
                <linearGradient id="viewsG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="clicksG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0D9488" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0D9488" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff' }}
              />
              <Area type="monotone" dataKey="profileViews" name="Profile Views" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#viewsG)" />
              <Area type="monotone" dataKey="linkClicks" name="Link Clicks" stroke="#0D9488" strokeWidth={3} fillOpacity={1} fill="url(#clicksG)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Links Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
          <h3 className="font-outfit font-bold text-lg text-slate-900">Top Performing Links</h3>
          <div className="space-y-3">
            {links.map((link) => (
              <div key={link.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                <div className="min-w-0 pr-2">
                  <div className="font-bold text-slate-900 truncate">{link.title}</div>
                  <div className="text-slate-400 truncate">{link.url}</div>
                </div>
                <div className="font-extrabold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg shrink-0">
                  {link.clicksCount} clicks
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
          <h3 className="font-outfit font-bold text-lg text-slate-900">Product Conversion Rate</h3>
          <div className="space-y-3">
            {products.map((p) => {
              const conv = p.viewsCount > 0 ? ((p.ordersCount / p.viewsCount) * 100).toFixed(1) : '0.0';
              return (
                <div key={p.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-900">{p.name}</div>
                    <div className="text-slate-500">{p.viewsCount} views • {p.ordersCount} orders</div>
                  </div>
                  <div className="font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
                    {conv}% conv.
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
