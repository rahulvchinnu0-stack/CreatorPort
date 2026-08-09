'use client';

import { useState, useEffect } from 'react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { LinkItem } from '@/types';
import {
  Plus,
  Trash2,
  ExternalLink,
  GripVertical,
  MousePointerClick,
  Globe,
  Instagram,
  Youtube,
  Twitter,
  Github,
  Users,
  Check,
} from 'lucide-react';

export default function LinksManagerPage() {
  const { activeProfile, isLoaded } = useCreatorStore();
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Link Form
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [iconName, setIconName] = useState('globe');

  useEffect(() => {
    if (activeProfile) {
      setLinks(store.getLinks(activeProfile.id));
    }
  }, [activeProfile]);

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading links...</div>;
  }

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    const newLink: LinkItem = {
      id: `l-${Date.now()}`,
      profileId: activeProfile.id,
      title: title.trim(),
      url: url.trim(),
      iconName,
      enabled: true,
      clicksCount: 0,
      displayOrder: links.length,
      createdAt: new Date().toISOString(),
    };

    const updated = [...links, newLink];
    setLinks(updated);
    store.saveLinks(activeProfile.id, updated);

    setTitle('');
    setUrl('');
    setShowAddModal(false);
  };

  const handleToggleEnabled = (id: string) => {
    const updated = links.map((l) => (l.id === id ? { ...l, enabled: !l.enabled } : l));
    setLinks(updated);
    store.saveLinks(activeProfile.id, updated);
  };

  const handleDelete = (id: string) => {
    const updated = links.filter((l) => l.id !== id);
    setLinks(updated);
    store.saveLinks(activeProfile.id, updated);
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === links.length - 1)
    ) {
      return;
    }
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const reordered = [...links];
    const temp = reordered[index];
    reordered[index] = reordered[targetIndex];
    reordered[targetIndex] = temp;

    // re-assign display orders
    const normalized = reordered.map((item, i) => ({ ...item, displayOrder: i }));
    setLinks(normalized);
    store.saveLinks(activeProfile.id, normalized);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            Links Manager
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Add and manage unlimited social profiles, websites, communities, and custom links.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Link</span>
        </button>
      </div>

      {/* Links List */}
      <div className="space-y-4">
        {links.map((link, idx) => (
          <div
            key={link.id}
            className={`p-5 rounded-2xl bg-white border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs ${
              link.enabled ? 'border-slate-200/80' : 'border-slate-200 bg-slate-50/50 opacity-60'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex flex-col gap-1 text-slate-300">
                <button
                  type="button"
                  onClick={() => handleMove(idx, 'up')}
                  disabled={idx === 0}
                  className="hover:text-slate-600 disabled:opacity-20 cursor-pointer text-xs font-bold"
                >
                  ▲
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 'down')}
                  disabled={idx === links.length - 1}
                  className="hover:text-slate-600 disabled:opacity-20 cursor-pointer text-xs font-bold"
                >
                  ▼
                </button>
              </div>

              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-blue-600" />
              </div>

              <div className="min-w-0">
                <h4 className="font-bold text-slate-900 text-sm truncate">{link.title}</h4>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-slate-400 hover:text-blue-600 truncate flex items-center gap-1"
                >
                  <span>{link.url}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-center">
              <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <MousePointerClick className="w-3.5 h-3.5 text-blue-600" />
                <span>{link.clicksCount} clicks</span>
              </div>

              {/* Enable Toggle */}
              <button
                type="button"
                onClick={() => handleToggleEnabled(link.id)}
                className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${
                  link.enabled ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    link.enabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => handleDelete(link.id)}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {links.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <Globe className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="font-bold text-slate-800 text-base">Share your first link</h3>
            <p className="text-slate-500 text-xs">Add your Instagram, YouTube, portfolio, or community URL.</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-600/20"
            >
              + Add Link Now
            </button>
          </div>
        )}
      </div>

      {/* Add Link Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-5 border border-slate-100">
            <h3 className="font-outfit font-bold text-xl text-slate-900">Add New Link</h3>

            <form onSubmit={handleAddLink} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Link Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 📸 Follow my Instagram for daily reels"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Destination URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://instagram.com/yourhandle"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20"
                >
                  Save Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
