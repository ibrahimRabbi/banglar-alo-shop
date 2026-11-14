'use client';
import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Banknote, Check, Copy, CreditCard, Lock, Smartphone } from 'lucide-react';
import { showToast } from '@/utils/Toast';

/* ------------------------------------------------------------------ */
/* Types, validation & payload helpers (used by the payment page)       */
/* ------------------------------------------------------------------ */

export type PaymentMethod = 'cod' | 'bkash' | 'card';

export interface PaymentDetails {
    method: PaymentMethod;
    bkashNumber: string;
    bkashTrxId: string;
    cardNumber: string;
    cardName: string;
    cardExpiry: string; // MM/YY
    cardCvv: string;
}

export type PaymentErrors = Partial<Record<keyof PaymentDetails, string>>;

export const INITIAL_PAYMENT: PaymentDetails = {
    method: 'cod',
    bkashNumber: '',
    bkashTrxId: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
};

// TODO: put your real bKash merchant / personal number here.
export const BKASH_MERCHANT_NUMBER = '01XXXXXXXXX';

const digits = (s: string) => s.replace(/\D/g, '');

const luhnValid = (num: string) => {
    let sum = 0;
    let alt = false;
    for (let i = num.length - 1; i >= 0; i--) {
        let n = Number(num[i]);
        if (alt) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        sum += n;
        alt = !alt;
    }
    return num.length > 0 && sum % 10 === 0;
};

export const detectCardBrand = (num: string): string | null => {
    const n = digits(num);
    if (/^4/.test(n)) return 'Visa';
    if (/^(5[1-5]|2[2-7])/.test(n)) return 'Mastercard';
    if (/^3[47]/.test(n)) return 'Amex';
    return null;
};

export const validatePayment = (d: PaymentDetails): PaymentErrors => {
    const e: PaymentErrors = {};

    if (d.method === 'bkash') {
        if (!/^01[3-9]\d{8}$/.test(digits(d.bkashNumber))) e.bkashNumber = 'Enter a valid 11-digit bKash number (01XXXXXXXXX).';
        if (!/^[A-Za-z0-9]{8,12}$/.test(d.bkashTrxId.trim())) e.bkashTrxId = 'Enter the transaction ID from your bKash confirmation SMS.';
    }

    if (d.method === 'card') {
        const num = digits(d.cardNumber);
        if (num.length < 13 || num.length > 19 || !luhnValid(num)) e.cardNumber = 'Enter a valid card number.';
        if (d.cardName.trim().length < 2) e.cardName = 'Enter the name printed on the card.';

        const m = /^(\d{2})\/(\d{2})$/.exec(d.cardExpiry);
        if (!m) {
            e.cardExpiry = 'Use MM/YY.';
        } else {
            const month = Number(m[1]);
            const year = 2000 + Number(m[2]);
            const now = new Date();
            const expired = year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1);
            if (month < 1 || month > 12 || expired) e.cardExpiry = 'Card has expired or date is invalid.';
        }
        if (!/^\d{3,4}$/.test(d.cardCvv)) e.cardCvv = '3 or 4 digits.';
    }

    return e;
};

/**
 * What is safe to send to your own backend.
 * Raw card number / CVV / expiry are NEVER included. Card payments must go through a
 * PCI-compliant gateway (SSLCommerz, Stripe ...) that returns a token or payment id.
 */
export const buildPaymentPayload = (d: PaymentDetails) => {
    if (d.method === 'bkash') {
        return { method: 'bkash' as const, bkashNumber: digits(d.bkashNumber), trxId: d.bkashTrxId.trim().toUpperCase(), status: 'pending-verification' };
    }
    if (d.method === 'card') {
        const n = digits(d.cardNumber);
        return { method: 'card' as const, brand: detectCardBrand(n), last4: n.slice(-4), status: 'pending' };
    }
    return { method: 'cod' as const, status: 'pending' };
};

/* ------------------------------------------------------------------ */
/* UI                                                                   */
/* ------------------------------------------------------------------ */

const formatCardNumber = (v: string) => digits(v).slice(0, 19).replace(/(.{4})/g, '$1 ').trim();
const formatExpiry = (v: string) => {
    const d = digits(v).slice(0, 4);
    return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

interface FieldProps {
    label: string;
    error?: string;
    children: React.ReactNode;
}

const Field: React.FC<FieldProps> = ({ label, error, children }) => (
    <label className="block">
        <span className="block text-[10px] uppercase tracking-[0.2em] font-light text-zinc-500 mb-1.5">{label}</span>
        {children}
        {error && (
            <span role="alert" className="block mt-1 text-[10px] font-light text-red-500 tracking-wide">
                {error}
            </span>
        )}
    </label>
);

const inputClass = (error?: string) =>
    `w-full border px-3.5 py-3 text-xs font-light tracking-wide text-zinc-800 bg-white placeholder:text-zinc-300 focus:outline-none transition-colors ${error ? 'border-red-300 focus:border-red-500' : 'border-zinc-200 focus:border-zinc-900'
    }`;

interface Props {
    details: PaymentDetails;
    errors: PaymentErrors;
    amount: number;
    onChange: (patch: Partial<PaymentDetails>) => void;
}

const OPTIONS: { key: PaymentMethod; title: string; subtitle: string; icon: React.ReactNode; badge?: string }[] = [
    {
        key: 'cod',
        title: 'Cash on Delivery',
        subtitle: 'Pay in cash when your order arrives',
        icon: <Banknote className="w-5 h-5" />,
        badge: 'Popular',
    },
    {
        key: 'bkash',
        title: 'bKash',
        subtitle: 'Send money and confirm with your TrxID',
        icon: <Smartphone className="w-5 h-5" />,
    },
    {
        key: 'card',
        title: 'Credit / Debit Card',
        subtitle: 'Visa, Mastercard and Amex',
        icon: <CreditCard className="w-5 h-5" />,
    },
];

export const PaymentMethodSection: React.FC<Props> = ({ details, errors, amount, onChange }) => {
    const brand = detectCardBrand(details.cardNumber);

    const copyNumber = async () => {
        try {
            await navigator.clipboard.writeText(BKASH_MERCHANT_NUMBER);
            showToast('bKash number copied', 'success');
        } catch {
            showToast('Could not copy. Please copy it manually.', 'error');
        }
    };

    const panel = (key: PaymentMethod) => {
        if (key === 'cod') {
            return (
                <ul className="space-y-2 text-[11px] font-light text-zinc-500 tracking-wide leading-relaxed">
                    <li className="flex gap-2">
                        <Check className="w-3.5 h-3.5 text-zinc-800 mt-0.5 shrink-0" />
                        <span>Pay ৳ {amount.toLocaleString()} in cash to the courier at your doorstep.</span>
                    </li>
                    <li className="flex gap-2">
                        <Check className="w-3.5 h-3.5 text-zinc-800 mt-0.5 shrink-0" />
                        <span>Check your parcel before paying. 14-day easy returns apply.</span>
                    </li>
                    <li className="flex gap-2">
                        <Check className="w-3.5 h-3.5 text-zinc-800 mt-0.5 shrink-0" />
                        <span>Please keep the exact amount ready if possible.</span>
                    </li>
                </ul>
            );
        }

        if (key === 'bkash') {
            return (
                <div className="space-y-5">
                    <div className="bg-zinc-50 border border-zinc-100 p-4 space-y-3">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-light">How to pay</p>
                        <ol className="space-y-2 text-[11px] font-light text-zinc-600 tracking-wide leading-relaxed list-decimal list-inside">
                            <li>Open your bKash app and choose <span className="text-zinc-900">Send Money</span>.</li>
                            <li>
                                Send <span className="text-zinc-900 font-normal tabular-nums">৳ {amount.toLocaleString()}</span> to the number below.
                            </li>
                            <li>Enter your bKash number and the Transaction ID (TrxID) from the confirmation SMS.</li>
                        </ol>
                        <div className="flex items-center justify-between bg-white border border-zinc-200 px-3.5 py-2.5">
                            <span className="text-sm font-light tracking-[0.15em] text-zinc-900 tabular-nums">{BKASH_MERCHANT_NUMBER}</span>
                            <button
                                type="button"
                                onClick={copyNumber}
                                className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-900 cursor-pointer"
                            >
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Your bKash number" error={errors.bkashNumber}>
                            <input
                                type="tel"
                                inputMode="numeric"
                                autoComplete="tel"
                                maxLength={11}
                                placeholder="01XXXXXXXXX"
                                value={details.bkashNumber}
                                onChange={(e) => onChange({ bkashNumber: digits(e.target.value).slice(0, 11) })}
                                className={inputClass(errors.bkashNumber)}
                            />
                        </Field>
                        <Field label="Transaction ID (TrxID)" error={errors.bkashTrxId}>
                            <input
                                type="text"
                                autoComplete="off"
                                maxLength={12}
                                placeholder="e.g. 8N7A6D5EE7"
                                value={details.bkashTrxId}
                                onChange={(e) => onChange({ bkashTrxId: e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase() })}
                                className={`${inputClass(errors.bkashTrxId)} uppercase`}
                            />
                        </Field>
                    </div>
                    <p className="text-[10px] font-light text-zinc-400 tracking-wide">We verify your payment before dispatching the order.</p>
                </div>
            );
        }

        // card
        return (
            <div className="space-y-5">
                {/* live card preview */}
                <div className="relative overflow-hidden w-full max-w-sm aspect-[1.586/1] bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-600 text-white p-5 flex flex-col justify-between shadow-lg">
                    <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/5" />
                    <div className="absolute -right-2 top-16 w-32 h-32 rounded-full bg-white/5" />
                    <div className="flex items-center justify-between relative">
                        <div className="w-9 h-7 rounded-[4px] bg-gradient-to-br from-amber-200 to-amber-400 opacity-90" />
                        <span className="text-[10px] uppercase tracking-[0.25em] font-light">{brand ?? 'Card'}</span>
                    </div>
                    <p className="relative text-base sm:text-lg tracking-[0.18em] font-light tabular-nums">
                        {details.cardNumber || '•••• •••• •••• ••••'}
                    </p>
                    <div className="relative flex items-end justify-between text-[10px] uppercase tracking-[0.2em] font-light">
                        <div className="min-w-0">
                            <p className="text-white/50 text-[8px]">Card holder</p>
                            <p className="truncate max-w-[170px]">{details.cardName || 'Your name'}</p>
                        </div>
                        <div>
                            <p className="text-white/50 text-[8px]">Expires</p>
                            <p className="tabular-nums">{details.cardExpiry || 'MM/YY'}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <Field label="Card number" error={errors.cardNumber}>
                            <input
                                type="text"
                                inputMode="numeric"
                                autoComplete="cc-number"
                                placeholder="1234 5678 9012 3456"
                                value={details.cardNumber}
                                onChange={(e) => onChange({ cardNumber: formatCardNumber(e.target.value) })}
                                className={`${inputClass(errors.cardNumber)} tabular-nums tracking-[0.12em]`}
                            />
                        </Field>
                    </div>
                    <div className="col-span-2">
                        <Field label="Name on card" error={errors.cardName}>
                            <input
                                type="text"
                                autoComplete="cc-name"
                                placeholder="As printed on the card"
                                value={details.cardName}
                                onChange={(e) => onChange({ cardName: e.target.value })}
                                className={`${inputClass(errors.cardName)} uppercase`}
                            />
                        </Field>
                    </div>
                    <Field label="Expiry" error={errors.cardExpiry}>
                        <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            placeholder="MM/YY"
                            maxLength={5}
                            value={details.cardExpiry}
                            onChange={(e) => onChange({ cardExpiry: formatExpiry(e.target.value) })}
                            className={`${inputClass(errors.cardExpiry)} tabular-nums`}
                        />
                    </Field>
                    <Field label="CVV" error={errors.cardCvv}>
                        <input
                            type="password"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            placeholder="•••"
                            maxLength={4}
                            value={details.cardCvv}
                            onChange={(e) => onChange({ cardCvv: digits(e.target.value).slice(0, 4) })}
                            className={`${inputClass(errors.cardCvv)} tabular-nums`}
                        />
                    </Field>
                </div>

                <p className="flex items-center gap-1.5 text-[10px] font-light text-zinc-400 tracking-wide">
                    <Lock className="w-3 h-3" />
                    Card details are never saved on this device.
                </p>
            </div>
        );
    };

    return (
        <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light mb-1.5">Step 2</p>
            <h2 className="text-base sm:text-lg font-light uppercase tracking-[0.15em] text-zinc-800">Payment Method</h2>
            <div className="flex items-center gap-2 mt-3 mb-6">
                <div className="w-8 h-px bg-zinc-200" />
                <div className="w-2 h-px bg-zinc-300" />
            </div>

            <div role="radiogroup" aria-label="Payment method" className="space-y-3">
                {OPTIONS.map((opt) => {
                    const selected = details.method === opt.key;
                    return (
                        <div
                            key={opt.key}
                            className={`border transition-all duration-200 ${selected ? 'border-zinc-900 shadow-sm' : 'border-zinc-200 hover:border-zinc-400'}`}
                        >
                            <button
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => onChange({ method: opt.key })}
                                className="w-full flex items-center gap-4 p-4 sm:p-5 text-left cursor-pointer"
                            >
                                <span
                                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${selected ? 'border-zinc-900' : 'border-zinc-300'
                                        }`}
                                >
                                    {selected && <span className="w-2 h-2 rounded-full bg-zinc-900" />}
                                </span>
                                <span
                                    className={`w-10 h-10 flex items-center justify-center shrink-0 transition-colors ${selected ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-500'
                                        }`}
                                >
                                    {opt.icon}
                                </span>
                                <span className="flex-1 min-w-0">
                                    <span className="block text-xs uppercase tracking-[0.18em] font-light text-zinc-800">{opt.title}</span>
                                    <span className="block text-[11px] font-light text-zinc-400 tracking-wide mt-0.5">{opt.subtitle}</span>
                                </span>
                                {opt.badge && (
                                    <span className="hidden sm:inline-block text-[9px] uppercase tracking-[0.2em] bg-zinc-900 text-white px-2 py-0.5 font-light">
                                        {opt.badge}
                                    </span>
                                )}
                            </button>

                            <AnimatePresence initial={false}>
                                {selected && (
                                    <motion.div
                                        key="panel"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.25, ease: 'easeOut' }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-4 sm:px-5 pb-5 pt-5 border-t border-zinc-100">{panel(opt.key)}</div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PaymentMethodSection;