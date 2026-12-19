'use client';

import { useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

export function ContactModal({
  open,
  title = 'Book a demo',
  onClose,
}: {
  open: boolean;
  title?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMsg('');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-3xl max-w-[480px] w-full p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-ink flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-md bg-brand-soft text-brand text-[11px] font-semibold mb-3">
              {SITE_CONFIG.name.toUpperCase()} PARTNER
            </div>
            <h3 className="text-[24px] font-display font-extrabold text-ink tracking-tight mb-1">
              {title}
            </h3>
            <p className="text-[13.5px] text-ink-muted mb-5">
              Every inquiry is read by a partner. We reply within one business day.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
              />
              <textarea
                rows={3}
                required
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Tell us about your brand, stage, and timeline..."
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-[14px] resize-none focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
              />
              <button
                type="submit"
                className="w-full bg-brand hover:bg-brand-hover text-white text-[14.5px] font-semibold py-3 rounded-xl transition-colors"
              >
                Send Request →
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-brand-lime text-brand-darkbg flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-[22px] font-display font-extrabold text-ink">Inquiry received!</h3>
            <p className="text-[14px] text-ink-muted">
              Thanks, {name}! A senior {SITE_CONFIG.name} partner replies within one business day.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="bg-brand text-white text-[14px] font-semibold px-6 py-2.5 rounded-lg"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
