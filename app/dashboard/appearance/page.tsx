'use client';

import { useState, useEffect } from 'react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { CreatorTheme, ProfileTheme } from '@/types';
import { Palette, Check, Save } from 'lucide-react';

const PALETTES = [
  { name: 'Indigo Sleek', bg: 'bg-slate-900', card: 'bg-slate-800', text: 'text-white', accent: 'bg-blue-600' },
  { name: 'Warm Cream', bg: 'bg-amber-50/60', card: 'bg-white', text: 'text-slate-900', accent: 'bg-amber-700' },
  { name: 'Teal Modern', bg: 'bg-teal-950', card: 'bg-teal-900', text: 'text-white', accent: 'bg-teal-500' },
  { name: 'Clean White', bg: 'bg-slate-50', card: 'bg-white', text: 'text-slate-900', accent: 'bg-blue-600' },
];

export default function AppearancePage() {
  const { activeProfile, isLoaded } = useCreatorStore();
  const [theme, setTheme] = useState<ProfileTheme>({
    mode: 'light',
    primaryColor: '#2563EB',
    accentColor: '#0D9488',
    backgroundColor: '#F8FAFC',
    textColor: '#0F172A',
    buttonStyle: 'rounded',
    fontFamily: 'jakarta',
    backgroundStyle: 'solid',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (activeProfile?.theme) {
      setTheme({ ...activeProfile.theme });
    }
  }, [activeProfile]);

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading appearance customization...</div>;
  }

  const handleSaveTheme = () => {
    store.saveProfileTheme(activeProfile.id, theme);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            Appearance & Branding
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Customize colors, font pairings, button shapes, and background styles for your public profile.
          </p>
        </div>

        <button
          onClick={handleSaveTheme}
          className="px-6 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          {saved ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Theme Saved!' : 'Save Appearance'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Options */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-2xs space-y-6">
          <h3 className="font-outfit font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">
            Theme Presets
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {PALETTES.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setTheme({
                  ...theme,
                  primaryColor: p.name.includes('Indigo') ? '#2563EB' : p.name.includes('Cream') ? '#B45309' : p.name.includes('Teal') ? '#0D9488' : '#2563EB',
                })}
                className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                  p.bg
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${p.text}`}>{p.name}</span>
                  <div className={`w-3 h-3 rounded-full ${p.accent}`} />
                </div>
              </button>
            ))}
          </div>

          <h3 className="font-outfit font-bold text-lg text-slate-900 border-b border-slate-100 pb-3 pt-4">
            Button Shapes
          </h3>

          <div className="grid grid-cols-3 gap-3">
            {(['square', 'soft', 'rounded'] as const).map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setTheme({ ...theme, buttonStyle: style })}
                className={`p-3 rounded-xl border text-center font-semibold text-xs capitalize transition-all cursor-pointer ${
                  theme.buttonStyle === style
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Right Phone Preview */}
        <div className="flex justify-center items-start">
          <div className="bg-white border-8 border-slate-900 rounded-[40px] shadow-2xl p-6 w-full max-w-sm text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-slate-200 mx-auto" />
            <h4 className="font-bold text-slate-900 text-base">{activeProfile.name}</h4>
            <p className="text-xs text-slate-500">@{activeProfile.username}</p>

            <div
              className={`p-3 text-xs font-bold text-white shadow-md transition-all ${
                theme.buttonStyle === 'rounded' ? 'rounded-full' : theme.buttonStyle === 'square' ? 'rounded-none' : 'rounded-xl'
              }`}
              style={{ backgroundColor: theme.primaryColor }}
            >
              Sample Public Link Button
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
