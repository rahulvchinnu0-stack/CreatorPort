'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Check,
  X,
  User,
  AtSign,
  MessageSquare,
  FileText,
  Tag,
  Camera,
  CheckCircle,
} from 'lucide-react';
import { store } from '@/lib/store';
import { CreatorCategory } from '@/types';
import confetti from 'canvas-confetti';

const CATEGORIES: CreatorCategory[] = [
  'Creator',
  'Designer',
  'Developer',
  'Entrepreneur',
  'Educator',
  'Influencer',
  'Freelancer',
  'Artist',
  'Business',
  'Other',
];

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Form states
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [bio, setBio] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [category, setCategory] = useState<CreatorCategory>('Creator');
  const [avatarUrl, setAvatarUrl] = useState(AVATAR_PRESETS[0]);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const prefillName = sessionStorage.getItem('onboarding_prefill_name');
      if (prefillName) {
        setName(prefillName);
        const autoUser = prefillName.toLowerCase().replace(/[^a-z0-9]/g, '');
        setUsername(autoUser);
        setUsernameAvailable(store.checkUsernameAvailable(autoUser));
      }
    }
  }, []);

  // Check username availability on change
  const handleUsernameChange = (val: string) => {
    const clean = val.toLowerCase().replace(/[^a-z0-9_]/g, '');
    setUsername(clean);
    if (clean.length >= 3) {
      setUsernameAvailable(store.checkUsernameAvailable(clean));
    } else {
      setUsernameAvailable(null);
    }
  };

  const handleNext = () => {
    if (step === 1 && !name.trim()) return;
    if (step === 2 && (!username.trim() || !usernameAvailable)) return;
    if (step === 4 && !whatsapp.trim()) return;

    if (step < 6) {
      setStep(step + 1);
    } else {
      // Step 6 completed -> Save created profile
      const newProfileId = `p-${Date.now()}`;
      const newUserId = `u-${Date.now()}`;

      const createdProfile = {
        id: newProfileId,
        userId: newUserId,
        name: name.trim(),
        username: username.toLowerCase().trim(),
        bio: bio.trim() || 'Digital creator sharing links & products.',
        category,
        avatarUrl,
        whatsappNumber: whatsapp.replace(/[^\d+]/g, ''),
        verified: false,
        socialLinks: {},
        theme: {
          mode: 'light' as const,
          primaryColor: '#2563EB',
          accentColor: '#0D9488',
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
          buttonStyle: 'soft' as const,
          fontFamily: 'jakarta' as const,
          backgroundStyle: 'solid' as const,
        },
        isPublic: true,
        searchIndexable: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      store.saveProfile(createdProfile);
      store.setCurrentUser({
        id: newUserId,
        email: 'user@creatorport.com',
        name: name.trim(),
        role: 'user',
        profileId: newProfileId,
        username: username.toLowerCase().trim(),
      });

      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }

      setIsCompleted(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4 py-12 font-jakarta">
      
      {/* Brand Header */}
      <Link href="/" className="flex items-center gap-2.5 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-teal-600 to-emerald-500 p-0.5 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5 text-teal-400" />
          </div>
        </div>
        <span className="font-outfit font-extrabold text-2xl tracking-tight text-slate-900">
          Creator<span className="text-blue-600">Port</span>
        </span>
      </Link>

      {!isCompleted ? (
        <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8 space-y-6">
          
          {/* Step Progress Indicator Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
              <span>Step {step} of 6</span>
              <span className="text-blue-600 font-semibold">{Math.round((step / 6) * 100)}% Complete</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-teal-500 transition-all duration-300"
                style={{ width: `${(step / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* STEP 1: NAME */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h2 className="font-outfit font-bold text-2xl text-slate-900">What&apos;s your name?</h2>
                <p className="text-sm text-slate-500">This will be displayed at the top of your CreatorPort.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name or Brand Name</label>
                <div className="relative">
                  <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="e.g. Alex Morgan"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!username) {
                        handleUsernameChange(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ''));
                      }
                    }}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base font-medium text-slate-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: USERNAME */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h2 className="font-outfit font-bold text-2xl text-slate-900">Choose your username</h2>
                <p className="text-sm text-slate-500">This becomes your permanent CreatorPort URL link.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Unique Handle</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-slate-400 font-bold text-sm">creatorport.com/@</span>
                  <input
                    type="text"
                    autoFocus
                    placeholder="yourname"
                    value={username}
                    onChange={(e) => handleUsernameChange(e.target.value)}
                    className="w-full pl-[160px] pr-10 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base font-semibold text-blue-600"
                  />
                  {usernameAvailable === true && (
                    <CheckCircle className="w-5 h-5 text-emerald-500 absolute right-3" />
                  )}
                  {usernameAvailable === false && (
                    <X className="w-5 h-5 text-rose-500 absolute right-3" />
                  )}
                </div>

                {usernameAvailable === true && (
                  <p className="text-xs text-emerald-600 font-semibold mt-1.5 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> @{username} is available!
                  </p>
                )}
                {usernameAvailable === false && (
                  <p className="text-xs text-rose-600 font-semibold mt-1.5">
                    @{username} is already taken. Please try another handle.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: BIO */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h2 className="font-outfit font-bold text-2xl text-slate-900">Tell people about yourself</h2>
                <p className="text-sm text-slate-500">A short 1-2 sentence bio introducing what you create.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Creator Bio</label>
                <textarea
                  rows={3}
                  autoFocus
                  placeholder="e.g. Digital creator & designer sharing Canva templates, Figma kits, and daily creator tips."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-900"
                />
              </div>
            </div>
          )}

          {/* STEP 4: WHATSAPP NUMBER */}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h2 className="font-outfit font-bold text-2xl text-slate-900">Add your WhatsApp number</h2>
                <p className="text-sm text-slate-500">Customers will send product orders & inquiries to this number.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Number with Country Code</label>
                <div className="relative">
                  <MessageSquare className="w-5 h-5 text-emerald-600 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="e.g. 919876543210 (include country code)"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base font-semibold text-slate-900"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-1">Include country code without &apos;+&apos; sign (e.g. 91 for India).</p>
              </div>
            </div>
          )}

          {/* STEP 5: CATEGORY */}
          {step === 5 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h2 className="font-outfit font-bold text-2xl text-slate-900">Choose your creator category</h2>
                <p className="text-sm text-slate-500">This helps visitors discover your profile on CreatorPort.</p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`p-3 rounded-xl border text-sm font-bold text-left transition-all flex items-center justify-between cursor-pointer ${
                      category === cat
                        ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                    }`}
                  >
                    <span>{cat}</span>
                    {category === cat && <Check className="w-4 h-4 text-blue-600" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: AVATAR / PROFILE PHOTO */}
          {step === 6 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1">
                <h2 className="font-outfit font-bold text-2xl text-slate-900">Choose your profile photo</h2>
                <p className="text-sm text-slate-500">Pick a preset or paste a custom avatar URL.</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <img
                  src={avatarUrl}
                  alt="Avatar Preview"
                  className="w-24 h-24 rounded-full object-cover ring-4 ring-blue-500/20 shadow-md"
                />

                <div className="w-full space-y-2">
                  <span className="text-xs font-semibold text-slate-600">Preset Avatars:</span>
                  <div className="flex items-center justify-center gap-3">
                    {AVATAR_PRESETS.map((preset, idx) => (
                      <img
                        key={idx}
                        src={preset}
                        alt={`Preset ${idx}`}
                        onClick={() => setAvatarUrl(preset)}
                        className={`w-10 h-10 rounded-full object-cover cursor-pointer hover:scale-105 transition-transform ${
                          avatarUrl === preset ? 'ring-2 ring-blue-600 scale-105' : 'opacity-70'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="w-full pt-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Custom Image URL</label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 text-sm flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            <button
              type="button"
              onClick={handleNext}
              disabled={
                (step === 1 && !name.trim()) ||
                (step === 2 && (!username.trim() || !usernameAvailable)) ||
                (step === 4 && !whatsapp.trim())
              }
              className="px-6 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 transition-all text-sm flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {step === 6 ? 'Complete Setup' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* Final Completion Screen */
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8 text-center space-y-6 animate-in zoom-in-95">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h2 className="font-outfit font-extrabold text-3xl text-slate-900">
              Your CreatorPort is ready!
            </h2>
            <p className="text-sm text-slate-600">
              Your personal profile link is live at:<br />
              <strong className="text-blue-600 font-bold">creatorport.com/@{username}</strong>
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => router.push('/dashboard')}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href={`/${username}`}
              target="_blank"
              className="w-full py-3 px-4 rounded-xl font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors text-sm block text-center"
            >
              View My Public Profile
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
