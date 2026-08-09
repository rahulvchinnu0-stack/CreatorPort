'use client';

import { useState, useEffect } from 'react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { CreatorProfile } from '@/types';
import {
  Save,
  CheckCircle,
  User,
  AtSign,
  FileText,
  MapPin,
  Globe,
  MessageSquare,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  Github,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';

export default function ProfileEditorPage() {
  const { activeProfile, isLoaded } = useCreatorStore();
  const [profile, setProfile] = useState<CreatorProfile | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (activeProfile) {
      setProfile({ ...activeProfile });
    }
  }, [activeProfile]);

  if (!isLoaded || !profile) {
    return <div className="p-8 text-center text-slate-500">Loading profile editor...</div>;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            Profile Editor
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Personalize your CreatorPort avatar, bio, location, and social handles.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          {saved ? <CheckCircle className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Changes Saved!' : 'Save Profile'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form Column */}
        <form onSubmit={handleSave} className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-2xs space-y-6">
          
          <h3 className="font-outfit font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">
            General Information
          </h3>

          <div className="space-y-4">
            
            {/* Avatar URL */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Avatar Image URL</label>
              <div className="flex items-center gap-3">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-200"
                />
                <input
                  type="text"
                  value={profile.avatarUrl}
                  onChange={(e) => setProfile({ ...profile, avatarUrl: e.target.value })}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-medium"
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Display Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                />
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Username Handle</label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-slate-400 font-bold text-xs">@</span>
                <input
                  type="text"
                  required
                  value={profile.username}
                  onChange={(e) => setProfile({ ...profile, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-bold text-blue-600"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Your public profile URL: creatorport.com/@{profile.username}</p>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={profile.category}
                onChange={(e) => setProfile({ ...profile, category: e.target.value as any })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium bg-white"
              >
                {['Creator', 'Designer', 'Developer', 'Entrepreneur', 'Educator', 'Influencer', 'Freelancer', 'Artist', 'Business', 'Other'].map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Short Bio</label>
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            {/* Location & Website */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Mumbai, India"
                    value={profile.location || ''}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Personal Website</label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="url"
                    placeholder="https://yourwebsite.com"
                    value={profile.website || ''}
                    onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Order Number</label>
              <div className="relative">
                <MessageSquare className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. 919876543210"
                  value={profile.whatsappNumber}
                  onChange={(e) => setProfile({ ...profile, whatsappNumber: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-semibold text-slate-900"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">This number receives customer checkout messages from your profile.</p>
            </div>

          </div>

          <h3 className="font-outfit font-bold text-lg text-slate-900 border-b border-slate-100 pb-3 pt-4">
            Social Media Handles
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Instagram className="w-3.5 h-3.5 text-rose-500" /> Instagram URL
              </label>
              <input
                type="text"
                placeholder="https://instagram.com/yourhandle"
                value={profile.socialLinks?.instagram || ''}
                onChange={(e) => setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, instagram: e.target.value }
                })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Youtube className="w-3.5 h-3.5 text-rose-600" /> YouTube Channel
              </label>
              <input
                type="text"
                placeholder="https://youtube.com/@yourchannel"
                value={profile.socialLinks?.youtube || ''}
                onChange={(e) => setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, youtube: e.target.value }
                })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Twitter className="w-3.5 h-3.5 text-slate-800" /> X / Twitter
              </label>
              <input
                type="text"
                placeholder="https://x.com/yourhandle"
                value={profile.socialLinks?.twitter || ''}
                onChange={(e) => setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, twitter: e.target.value }
                })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
            >
              Save Profile
            </button>
          </div>

        </form>

        {/* Right Live Phone Preview Column */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="sticky top-8 space-y-3 w-full max-w-sm">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
              <span>Live Profile Preview</span>
              <span className="text-teal-600 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Syncing
              </span>
            </div>

            <div className="bg-white border-8 border-slate-900 rounded-[40px] shadow-2xl p-5 space-y-5 text-center relative overflow-hidden">
              <div className="w-24 h-4 bg-slate-900 rounded-b-xl mx-auto absolute top-0 left-1/2 -translate-x-1/2" />

              <div className="pt-6 space-y-2">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto ring-4 ring-slate-100 shadow-md"
                />
                <div>
                  <div className="flex items-center justify-center gap-1">
                    <h4 className="font-bold text-slate-900 text-base">{profile.name}</h4>
                    {profile.verified && <BadgeCheck className="w-4 h-4 text-blue-600 fill-blue-50" />}
                  </div>
                  <span className="text-xs font-semibold text-blue-600 uppercase">@{profile.username}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed px-2">{profile.bio}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 space-y-1">
                <div className="font-bold text-slate-800">WhatsApp Orders Active</div>
                <div>+{profile.whatsappNumber}</div>
              </div>

              <div className="pt-2 text-[11px] text-slate-400 font-medium">
                Powered by CreatorPort
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
