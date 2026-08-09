'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';
import { CreatorProfile, LinkItem, ProductItem } from '@/types';
import OrderWhatsAppModal from '@/components/OrderWhatsAppModal';
import {
  BadgeCheck,
  Globe,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  ExternalLink,
  ShoppingBag,
  Share2,
  Sparkles,
  Check,
  MessageSquare,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ username?: string }>;
}

export default function PublicProfilePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const rawUsername = resolvedParams?.username || '';
  const cleanUsername = rawUsername.replace(/^@/, '').toLowerCase();

  const [profile, setProfile] = useState<CreatorProfile | undefined>(undefined);
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!cleanUsername) {
      setLoaded(true);
      return;
    }
    const prof = store.getProfileByUsername(cleanUsername);
    if (prof) {
      setProfile(prof);
      setLinks(store.getLinks(prof.id).filter((l) => l.enabled));
      setProducts(store.getProducts(prof.id).filter((p) => p.active));
      store.recordProfileView(prof.id);
    }
    setLoaded(true);
  }, [cleanUsername]);

  if (loaded && !profile) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center space-y-4 font-jakarta">
        <div className="w-16 h-16 rounded-2xl bg-slate-200/80 flex items-center justify-center text-slate-500 font-extrabold text-2xl">
          ?
        </div>
        <h1 className="font-outfit font-extrabold text-2xl text-slate-900">
          Profile @{cleanUsername || 'unknown'} Not Found
        </h1>
        <p className="text-sm text-slate-500 max-w-sm">
          This CreatorPort page either doesn't exist yet or the username has changed.
        </p>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors"
        >
          Back to CreatorPort
        </Link>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-slate-400 text-sm font-jakarta">
        Loading creator profile...
      </div>
    );
  }

  const handleLinkClick = (link: LinkItem) => {
    store.recordLinkClick(link.id);
    window.open(link.url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({
        title: `${profile.name} - CreatorPort`,
        url: window.location.href,
      }).catch(() => {});
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const theme = profile.theme || {
    mode: 'light',
    primaryColor: '#2563EB',
    backgroundColor: '#F8FAFC',
    textColor: '#0F172A',
    buttonStyle: 'rounded',
  };

  const isDark = theme.mode === 'dark' || (theme.backgroundColor && (theme.backgroundColor.toLowerCase().includes('#0') || theme.backgroundColor.toLowerCase().includes('#1')));

  return (
    <div
      className={`min-h-screen py-10 px-4 sm:px-6 font-jakarta transition-colors duration-200`}
      style={{ backgroundColor: theme.backgroundColor || '#F8FAFC', color: theme.textColor || '#0F172A' }}
    >
      <div className="max-w-md mx-auto space-y-6">
        
        {/* Top Share Button */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-outfit font-extrabold text-sm text-slate-800 dark:text-white">
              Creator<span className="text-blue-600">Port</span>
            </span>
          </Link>

          <button
            onClick={handleShare}
            type="button"
            className="p-2.5 rounded-full bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white transition-all shadow-2xs flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Link' : 'Share'}</span>
          </button>
        </div>

        {/* Profile Card */}
        <div className={`p-6 sm:p-8 rounded-3xl ${isDark ? 'bg-slate-800/80 border-slate-700 text-white' : 'bg-white border-slate-200/80 text-slate-900'} border shadow-xl text-center space-y-5 relative`}>
          
          <div className="relative inline-block mx-auto">
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
              alt={profile.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-4 ring-blue-500/20 shadow-md mx-auto"
            />
            {profile.verified && (
              <div className="absolute bottom-1 right-1 bg-blue-600 text-white rounded-full p-1 shadow-sm">
                <BadgeCheck className="w-4 h-4" />
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-center gap-1.5">
              <h1 className="font-outfit font-extrabold text-2xl tracking-tight">
                {profile.name}
              </h1>
            </div>
            <p className="text-xs font-bold text-blue-500 tracking-wide uppercase mt-0.5">
              @{profile.username} • {profile.category || 'Creator'}
            </p>
          </div>

          {profile.bio && (
            <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'} leading-relaxed max-w-xs mx-auto`}>
              {profile.bio}
            </p>
          )}

          {/* Social Links */}
          <div className="flex items-center justify-center gap-2.5 pt-1">
            {profile.socialLinks?.instagram && (
              <a
                href={profile.socialLinks.instagram.startsWith('http') ? profile.socialLinks.instagram : `https://instagram.com/${profile.socialLinks.instagram}`}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl ${isDark ? 'bg-slate-700 text-slate-200 hover:text-blue-400' : 'bg-slate-100 text-slate-700 hover:text-blue-600'} transition-colors`}
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {profile.socialLinks?.youtube && (
              <a
                href={profile.socialLinks.youtube.startsWith('http') ? profile.socialLinks.youtube : `https://youtube.com/@${profile.socialLinks.youtube}`}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl ${isDark ? 'bg-slate-700 text-slate-200 hover:text-rose-400' : 'bg-slate-100 text-slate-700 hover:text-rose-600'} transition-colors`}
              >
                <Youtube className="w-4 h-4" />
              </a>
            )}
            {profile.socialLinks?.twitter && (
              <a
                href={profile.socialLinks.twitter.startsWith('http') ? profile.socialLinks.twitter : `https://x.com/${profile.socialLinks.twitter}`}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl ${isDark ? 'bg-slate-700 text-slate-200 hover:text-white' : 'bg-slate-100 text-slate-700 hover:text-slate-900'} transition-colors`}
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
            {profile.socialLinks?.linkedin && (
              <a
                href={profile.socialLinks.linkedin.startsWith('http') ? profile.socialLinks.linkedin : `https://linkedin.com/in/${profile.socialLinks.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl ${isDark ? 'bg-slate-700 text-slate-200 hover:text-blue-400' : 'bg-slate-100 text-slate-700 hover:text-blue-600'} transition-colors`}
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {profile.website && (
              <a
                href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl ${isDark ? 'bg-slate-700 text-slate-200 hover:text-teal-400' : 'bg-slate-100 text-slate-700 hover:text-teal-600'} transition-colors`}
              >
                <Globe className="w-4 h-4" />
              </a>
            )}
          </div>

        </div>

        {/* Links List */}
        {links.length > 0 && (
          <div className="space-y-3">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link)}
                type="button"
                className={`w-full p-4 rounded-2xl ${
                  isDark ? 'bg-slate-800/90 border-slate-700 text-white hover:bg-slate-800' : 'bg-white border-slate-200/80 text-slate-900 hover:bg-slate-50'
                } border shadow-md flex items-center justify-between font-semibold text-sm transition-all group cursor-pointer active:scale-98`}
              >
                <span className="flex items-center gap-3">
                  {link.thumbnailUrl && <img src={link.thumbnailUrl} alt="" className="w-5 h-5 rounded object-cover" />}
                  <span>{link.title}</span>
                </span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
              </button>
            ))}
          </div>
        )}

        {/* Digital Products Showcase */}
        {products.length > 0 && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between px-1">
              <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                <ShoppingBag className="w-4 h-4 text-emerald-500" /> Digital Products
              </span>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                WhatsApp Delivery
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className={`p-3.5 rounded-2xl ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200/80 text-slate-900'
                  } border shadow-md flex flex-col justify-between space-y-3`}
                >
                  <div className="space-y-2">
                    {prod.imageUrl && (
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="w-full h-32 object-cover rounded-xl border border-slate-200/50"
                      />
                    )}
                    <h3 className="font-bold text-sm line-clamp-1">{prod.name}</h3>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} line-clamp-2 leading-snug`}>
                      {prod.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                    <span className="font-extrabold text-emerald-600 text-sm">₹{prod.price}</span>
                    <button
                      onClick={() => setSelectedProduct(prod)}
                      type="button"
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 transition-all cursor-pointer shadow-xs active:scale-95"
                    >
                      <span>Order on WhatsApp</span>
                      <MessageSquare className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Attribution */}
        <div className="pt-6 text-center text-xs font-medium text-slate-400 flex items-center justify-center gap-1">
          Powered by{' '}
          <Link href="/" className="font-bold text-blue-600 hover:underline">
            CreatorPort.com
          </Link>
        </div>

      </div>

      {/* WhatsApp Modal */}
      {selectedProduct && profile && (
        <OrderWhatsAppModal
          product={selectedProduct}
          creator={profile}
          isOpen={Boolean(selectedProduct)}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
