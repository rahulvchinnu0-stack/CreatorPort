'use client';

import Link from 'next/link';
import {
  Eye,
  MousePointerClick,
  ShoppingBag,
  ShoppingCart,
  ArrowUpRight,
  Plus,
  ExternalLink,
  MessageSquare,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_CHART_DATA = [
  { day: 'Mon', views: 240, orders: 4 },
  { day: 'Tue', views: 320, orders: 8 },
  { day: 'Wed', views: 450, orders: 12 },
  { day: 'Thu', views: 380, orders: 9 },
  { day: 'Fri', views: 590, orders: 18 },
  { day: 'Sat', views: 720, orders: 24 },
  { day: 'Sun', views: 890, orders: 31 },
];

export default function DashboardOverview() {
  const { activeProfile, isLoaded } = useCreatorStore();

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading your CreatorPort overview...</div>;
  }

  const links = store.getLinks(activeProfile.id);
  const products = store.getProducts(activeProfile.id);
  const orders = store.getOrders(activeProfile.id);

  // Compute total stats
  const totalProfileViews = 3420 + products.reduce((acc, p) => acc + p.viewsCount, 0);
  const totalLinkClicks = links.reduce((acc, l) => acc + l.clicksCount, 0);
  const totalProductViews = products.reduce((acc, p) => acc + p.viewsCount, 0);
  const totalWhatsAppOrders = orders.length + products.reduce((acc, p) => acc + p.ordersCount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
              Welcome back, {activeProfile.name}! 👋
            </h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Here&apos;s a quick summary of your profile performance & recent customer activity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/products"
            className="px-4 py-2.5 rounded-xl font-bold text-sm bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Product
          </Link>
          <Link
            href={`/${activeProfile.username}`}
            target="_blank"
            className="px-4 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
          >
            <span>View Live Profile</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Profile Views */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Profile Views</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {totalProfileViews.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+14.2% from last week</span>
          </div>
        </div>

        {/* Link Clicks */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Link Clicks</span>
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <MousePointerClick className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {totalLinkClicks.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+8.7% from last week</span>
          </div>
        </div>

        {/* Product Views */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Product Views</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-outfit">
            {totalProductViews.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+22.5% from last week</span>
          </div>
        </div>

        {/* WhatsApp Orders */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">WhatsApp Orders</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-600 font-outfit">
            {totalWhatsAppOrders}
          </div>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>100% Direct conversion</span>
          </div>
        </div>

      </div>

      {/* Traffic & Activity Chart */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-outfit font-bold text-lg text-slate-900">Profile Engagement Trend</h3>
            <p className="text-xs text-slate-500">Daily profile views & WhatsApp customer inquiries</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
            Last 7 Days
          </span>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_CHART_DATA}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff' }}
              />
              <Area type="monotone" dataKey="views" name="Profile Views" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              <Area type="monotone" dataKey="orders" name="WhatsApp Orders" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorOrders)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Grid: Recent Orders & Top Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent WhatsApp Orders */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-outfit font-bold text-lg text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" /> Recent Customer Inquiries
            </h3>
            <Link
              href="/dashboard/orders"
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 4).map((ord) => (
              <div
                key={ord.id}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-bold text-slate-900 text-sm">{ord.productName}</div>
                  <div className="text-slate-500 font-medium">
                    By {ord.customerName} ({ord.customerWhatsapp})
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-slate-900 text-sm">₹{ord.totalAmount}</div>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-md font-bold text-[10px] uppercase ${
                      ord.status === 'Paid'
                        ? 'bg-emerald-100 text-emerald-800'
                        : ord.status === 'New'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ord.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-outfit font-bold text-lg text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-600" /> Top Performing Digital Products
            </h3>
            <Link
              href="/dashboard/products"
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
            >
              Manage Products <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {products.slice(0, 3).map((prod) => (
              <div
                key={prod.id}
                className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5 text-xs"
              >
                <img
                  src={prod.imageUrl}
                  alt={prod.name}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{prod.name}</h4>
                  <p className="text-slate-500">₹{prod.price} • {prod.ordersCount} orders</p>
                </div>
                <div className="text-right font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                  {prod.viewsCount} views
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
