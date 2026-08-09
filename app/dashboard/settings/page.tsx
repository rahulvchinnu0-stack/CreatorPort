'use client';

import { useState } from 'react';
import { useCreatorStore } from '@/hooks/use-store';
import { Settings, Save, CheckCircle, Shield, Bell, Key } from 'lucide-react';

export default function SettingsPage() {
  const { activeProfile, isLoaded } = useCreatorStore();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [whatsappNotifications, setWhatsappNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading settings...</div>;
  }

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            Account Settings
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage account security, WhatsApp order preferences, and notification channels.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          {saved ? <CheckCircle className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Settings Saved!' : 'Save Settings'}</span>
        </button>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-2xs max-w-3xl space-y-6">
        
        <h3 className="font-outfit font-bold text-lg text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <Bell className="w-5 h-5 text-blue-600" /> Notifications & Orders
        </h3>

        <div className="space-y-4 text-sm">
          <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200/80 cursor-pointer">
            <div>
              <div className="font-bold text-slate-900">WhatsApp Order Alerts</div>
              <div className="text-xs text-slate-500">Receive instant customer order notifications directly on WhatsApp.</div>
            </div>
            <input
              type="checkbox"
              checked={whatsappNotifications}
              onChange={(e) => setWhatsappNotifications(e.target.checked)}
              className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200/80 cursor-pointer">
            <div>
              <div className="font-bold text-slate-900">Weekly Performance Email Digest</div>
              <div className="text-xs text-slate-500">Get a summary of profile clicks, views, and product earnings every Monday.</div>
            </div>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
          </label>
        </div>

        <h3 className="font-outfit font-bold text-lg text-slate-900 border-b border-slate-100 pb-3 pt-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-teal-600" /> Security & Session
        </h3>

        <div className="space-y-3 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-900 text-sm">Change Account Password</div>
              <div className="text-slate-500">Update your email login credentials.</div>
            </div>
            <button
              onClick={() => alert('Password reset link sent to your email.')}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Reset Password
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
