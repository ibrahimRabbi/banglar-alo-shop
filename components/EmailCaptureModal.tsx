'use client';
import React, { useState } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { loginUser } from '@/utils/auth';
import { useUiPanel } from '@/utils/Useshop';

interface EmailCaptureModalProps {
  /** Dile controlled hoy. Na dile 'signin' panel (openPanel('signin')) diye khole. */
  isOpen?: boolean;
  onClose?: () => void;
}

export const EmailCaptureModal: React.FC<EmailCaptureModalProps> = ({ isOpen, onClose }) => {
  const [panelOpen, setPanelOpen] = useUiPanel('signin');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const open = isOpen ?? panelOpen;
  const close = () => {
    setPanelOpen(false);
    onClose?.();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    loginUser(email);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
      close();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25 }}
            className="relative bg-white w-full max-w-md p-6 sm:p-8 z-10 shadow-2xl border border-zinc-200"
          >
            <button onClick={close} className="absolute top-5 right-5 text-zinc-400 hover:text-zinc-900 transition-colors" aria-label="Close modal">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center pt-2">
              <span className="text-sm font-light tracking-[0.3em] uppercase text-zinc-900">B A I T</span>
              <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-400 font-light mt-3">Member Privilege</p>
              <h3 className="text-xl sm:text-2xl font-light uppercase tracking-[0.15em] text-zinc-900 mt-2">Join The Collective</h3>
              <p className="text-xs font-light text-zinc-500 tracking-wide mt-3 leading-relaxed">
                Enjoy priority access to private collection drops, private showroom invitations, and complimentary express dispatch nationwide.
              </p>
            </div>

            {submitted ? (
              <div className="mt-8 py-6 text-center space-y-2 bg-zinc-50 border border-zinc-100">
                <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-800">Welcome to BAIT</p>
                <p className="text-[11px] text-zinc-500 font-light">Your profile has been authenticated.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <input
                  type="email"
                  required
                  placeholder="ENTER YOUR EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 py-3.5 px-4 text-xs font-light text-zinc-800 tracking-wider placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3.5 text-xs uppercase tracking-[0.25em] font-light transition-colors flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[10px] text-zinc-400 font-light text-center tracking-wide mt-3">
                  By joining, you consent to receive curated updates. Unsubscribe anytime.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EmailCaptureModal;