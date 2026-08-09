'use client';

import { useState, useEffect } from 'react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { OrderItem } from '@/types';
import {
  ShoppingCart,
  MessageSquare,
  Search,
  Filter,
  CheckCircle,
  Clock,
  ExternalLink,
} from 'lucide-react';

export default function OrdersManagerPage() {
  const { activeProfile, isLoaded } = useCreatorStore();
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  useEffect(() => {
    if (activeProfile) {
      setOrders(store.getOrders(activeProfile.id));
    }
  }, [activeProfile]);

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading customer orders...</div>;
  }

  const handleStatusChange = (orderId: string, newStatus: OrderItem['status']) => {
    store.updateOrderStatus(orderId, newStatus);
    setOrders(store.getOrders(activeProfile.id));
  };

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customerWhatsapp.includes(searchQuery);

    const matchesStatus = statusFilter === 'All' || ord.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            WhatsApp Customer Orders
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Track inquiries, payment verifications, and WhatsApp delivery links.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-4 py-2 rounded-2xl text-xs font-bold border border-emerald-200/80">
          <MessageSquare className="w-4 h-4 text-emerald-600" />
          <span>Direct WhatsApp Orders Active</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by customer name or product..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 focus:outline-none text-xs font-semibold bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="New">New Inquiries</option>
            <option value="Pending">Pending Payment</option>
            <option value="Paid">Paid / Delivered</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
              <tr>
                <th className="p-4 pl-6">Order Details</th>
                <th className="p-4">Customer</th>
                <th className="p-4">WhatsApp</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((ord) => {
                const waMessage = encodeURIComponent(
                  `Hi ${ord.customerName}, thanks for ordering ${ord.productName}! Here is your download link: https://example.com/download`
                );
                const waLink = `https://wa.me/${ord.customerWhatsapp.replace(/[^0-9]/g, '')}?text=${waMessage}`;

                return (
                  <tr key={ord.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 pl-6 font-semibold text-slate-900">
                      <div>{ord.productName}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{new Date(ord.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="p-4 font-medium text-slate-800">
                      {ord.customerName}
                    </td>
                    <td className="p-4 font-mono text-slate-600">
                      +{ord.customerWhatsapp}
                    </td>
                    <td className="p-4 font-extrabold text-teal-700">
                      ₹{ord.totalAmount}
                    </td>
                    <td className="p-4">
                      <select
                        value={ord.status}
                        onChange={(e) => handleStatusChange(ord.id, e.target.value as any)}
                        className={`px-2.5 py-1 rounded-lg font-bold text-[11px] border focus:outline-none ${
                          ord.status === 'Paid'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : ord.status === 'New'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                      </select>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-xs transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Chat & Send File</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="p-12 text-center space-y-2">
            <ShoppingCart className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold text-slate-600">No customer orders match your search.</p>
          </div>
        )}
      </div>

    </div>
  );
}
