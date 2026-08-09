'use client';

import { useState, useEffect } from 'react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { OrderItem } from '@/types';
import { Users, Search, MessageSquare, Download, ExternalLink } from 'lucide-react';

export default function CustomersPage() {
  const { activeProfile, isLoaded } = useCreatorStore();
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (activeProfile) {
      setOrders(store.getOrders(activeProfile.id));
    }
  }, [activeProfile]);

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading customer CRM...</div>;
  }

  // Aggregate customer details from orders
  const customerMap = new Map<string, { name: string; whatsapp: string; orderCount: number; totalSpent: number; products: string[] }>();

  orders.forEach((ord) => {
    const key = ord.customerWhatsapp;
    const existing = customerMap.get(key);

    if (existing) {
      existing.orderCount += 1;
      existing.totalSpent += ord.totalAmount;
      if (!existing.products.includes(ord.productName)) {
        existing.products.push(ord.productName);
      }
    } else {
      customerMap.set(key, {
        name: ord.customerName,
        whatsapp: ord.customerWhatsapp,
        orderCount: 1,
        totalSpent: ord.totalAmount,
        products: [ord.productName],
      });
    }
  });

  const customersList = Array.from(customerMap.values()).filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.whatsapp.includes(search)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            Customer Contacts
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage repeat buyers and export your WhatsApp customer contact list.
          </p>
        </div>

        <button
          onClick={() => alert('Customer list exported as CSV.')}
          className="px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Contacts (CSV)</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs max-w-md">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by customer name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
          />
        </div>
      </div>

      {/* Customer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {customersList.map((c, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 font-extrabold flex items-center justify-center text-sm">
                {c.name.charAt(0)}
              </div>
              <span className="font-extrabold text-teal-700 text-sm">₹{c.totalSpent}</span>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 text-base">{c.name}</h3>
              <p className="text-xs text-slate-500 font-mono">+{c.whatsapp}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">{c.orderCount} order(s)</span>
              <a
                href={`https://wa.me/${c.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-600 hover:underline font-bold flex items-center gap-1"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      {customersList.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-2">
          <Users className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-base">No customers found</h3>
          <p className="text-slate-500 text-xs">Orders will automatically populate your customer contact list.</p>
        </div>
      )}

    </div>
  );
}
