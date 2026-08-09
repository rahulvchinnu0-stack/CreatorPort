'use client';

import { useState } from 'react';
import { X, ShoppingBag, Send, CheckCircle2, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { ProductItem, CreatorProfile } from '@/types';
import { store } from '@/lib/store';
import confetti from 'canvas-confetti';

interface OrderWhatsAppModalProps {
  product: ProductItem;
  creator: CreatorProfile;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderWhatsAppModal({
  product,
  creator,
  isOpen,
  onClose,
}: OrderWhatsAppModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const totalAmount = product.price * quantity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const rawCreatorNumber = creator.whatsappNumber ? creator.whatsappNumber.replace(/[^\d]/g, '') : '';
    if (!rawCreatorNumber) {
      setError("WhatsApp ordering isn't available for this creator yet.");
      return;
    }

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!whatsapp.trim() || whatsapp.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid WhatsApp number with country code (e.g. 919876543210).');
      return;
    }

    const cleanCustomerWhatsapp = whatsapp.replace(/[^\d+]/g, '');
    setLoading(true);

    try {
      // 1. Save order to database / store & Firestore
      await store.createOrder({
        profileId: creator.id,
        productId: product.id,
        productName: product.name,
        productPrice: product.price,
        quantity,
        totalAmount,
        customerName: name.trim(),
        customerWhatsapp: cleanCustomerWhatsapp,
        customerEmail: email.trim(),
        customerNote: note.trim(),
        status: 'New',
      });

      // 2. Prepare WhatsApp message
      const formattedMessage = `Hello, I want to purchase a product through CreatorPort.\n\nProduct: ${product.name}\nPrice: ₹${product.price}\nQuantity: ${quantity}\nTotal: ₹${totalAmount}\n\nCustomer Details:\nName: ${name.trim()}\nWhatsApp: ${cleanCustomerWhatsapp}${email.trim() ? `\nEmail: ${email.trim()}` : ''}${note.trim() ? `\nNote: ${note.trim()}` : ''}\n\nPlease provide the payment details and next steps.\nThank you.`;

      const waUrl = `https://wa.me/${rawCreatorNumber}?text=${encodeURIComponent(formattedMessage)}`;

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }

      setSubmitted(true);

      // Open WhatsApp in new tab after brief delay
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 400);
    } catch (err) {
      console.error('Order creation error:', err);
      setError("We couldn't create your order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-base">
            <ShoppingBag className="w-5 h-5 text-teal-600" />
            <span>Complete Order via WhatsApp</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Product Summary Box */}
            <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <img
                src={product.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80'}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg border border-slate-200"
              />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-teal-100 text-teal-800 inline-block mb-1">
                  {product.productType}
                </span>
                <h4 className="font-semibold text-slate-900 text-sm truncate">{product.name}</h4>
                <p className="text-xs text-slate-500">By {creator.name}</p>
              </div>
              <div className="text-right font-bold text-slate-900 text-base">
                ₹{product.price}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between py-2 border-b border-slate-100 text-sm">
              <span className="font-medium text-slate-700">Quantity</span>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  -
                </button>
                <span className="px-3 font-semibold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="flex items-center justify-between text-base font-bold text-slate-900 bg-teal-50/60 p-3 rounded-xl border border-teal-100">
              <span>Total Amount:</span>
              <span className="text-xl text-teal-700 font-extrabold">₹{totalAmount}</span>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {error}
              </div>
            )}

            {/* Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your WhatsApp Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 919876543210 (with country code)"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Note / Requirement <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Special requests"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 text-base active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 fill-white" />
                {loading ? 'Creating Order...' : 'Continue to WhatsApp'}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 text-center font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>We&apos;ll reply on WhatsApp within 15 minutes.</span>
              </div>
            </div>
          </form>
        ) : (
          /* Confirmation State */
          <div className="p-8 text-center space-y-5 animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900 text-xl">Order Request Sent!</h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Your order for <span className="font-semibold text-slate-900">&quot;{product.name}&quot;</span> has been recorded.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed text-left space-y-1.5">
              <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" /> What happens next?
              </div>
              <p>1. WhatsApp window has opened with your order summary.</p>
              <p>2. Send the pre-filled message to <strong>{creator.name}</strong>.</p>
              <p>3. The creator will share payment links & instant access files directly on WhatsApp.</p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors text-sm"
              >
                Close & Return
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
