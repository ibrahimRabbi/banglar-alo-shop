'use client';
import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Lock, ShieldCheck, Truck, X } from 'lucide-react';
import type { CartItem } from '@/types';
import { FREE_SHIPPING_THRESHOLD } from '@/components/Chekoutsummery';
import type { PaymentMethod } from './Paymentmethodsection';

interface Props {
    items: CartItem[];
    count: number;
    subtotal: number;
    shipping: number;
    total: number;
    method: PaymentMethod;
    isPlacing: boolean;
    disabled?: boolean;
    errorMessage: string | null;
    onDismissError: () => void;
    onPlaceOrder: () => void;
}

const METHOD_LABEL: Record<PaymentMethod, string> = {
    cod: 'Cash on Delivery',
    bkash: 'bKash',
    card: 'Credit / Debit Card',
};

export const PaymentSummary: React.FC<Props> = ({
    items,
    count,
    subtotal,
    shipping,
    total,
    method,
    isPlacing,
    disabled,
    errorMessage,
    onDismissError,
    onPlaceOrder,
}) => {
    const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    const payNow = method !== 'cod';

    return (
        <aside className="w-full">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }} className="space-y-4">
                <div className="border border-zinc-100 p-6 sm:p-8">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light mb-1.5">Summary</p>
                    <div className="flex items-baseline justify-between">
                        <h2 className="text-base sm:text-lg font-light uppercase tracking-[0.15em] text-zinc-800">Your Order</h2>
                        <span className="text-[10px] uppercase tracking-widest text-zinc-400">{count} {count === 1 ? 'item' : 'items'}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-3 mb-6">
                        <div className="w-8 h-px bg-zinc-200" />
                        <div className="w-2 h-px bg-zinc-300" />
                    </div>

                    {/* Product list */}
                    <ul className="mb-6 pb-6 border-b border-zinc-100 space-y-4 max-h-72 overflow-y-auto pr-1">
                        {items.map((item) => (
                            <li key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-3">
                                <div className="relative w-14 h-[72px] bg-zinc-100 flex-shrink-0 overflow-hidden">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    <span className="absolute -top-0 -right-0 min-w-4 h-4 px-1 bg-zinc-900 text-white text-[9px] flex items-center justify-center tabular-nums">
                                        {item.quantity}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[11px] uppercase tracking-[0.12em] font-light text-zinc-800 line-clamp-2">{item.title}</p>
                                    <p className="text-[10px] font-light text-zinc-400 mt-1 tracking-wide capitalize">
                                        {item.color} · {item.size}
                                    </p>
                                    <p className="text-[10px] font-light text-zinc-400 mt-0.5 tabular-nums">
                                        ৳ {item.price.toLocaleString()} × {item.quantity}
                                    </p>
                                </div>
                                <p className="text-xs font-light text-zinc-800 tabular-nums">৳ {(item.price * item.quantity).toLocaleString()}</p>
                            </li>
                        ))}
                    </ul>

                    {/* Free shipping progress */}
                    {remainingForFree > 0 ? (
                        <div className="mb-6">
                            <p className="text-[10px] font-light text-zinc-500 tracking-wide mb-2">
                                Add <span className="text-zinc-900 tabular-nums">৳ {remainingForFree.toLocaleString()}</span> more for free shipping
                            </p>
                            <div className="h-1 bg-zinc-100">
                                <motion.div className="h-full bg-zinc-900" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} />
                            </div>
                        </div>
                    ) : (
                        <p className="mb-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-emerald-700 font-light">
                            <Truck className="w-3.5 h-3.5" /> You unlocked free shipping
                        </p>
                    )}

                    {/* Bill details */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-400">Subtotal ({count})</span>
                            <span className="text-xs font-light text-zinc-700 tracking-wide tabular-nums">৳ {subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-400">Shipping</span>
                            <span className="text-xs font-light text-zinc-700 tracking-wide tabular-nums">
                                {shipping === 0 ? 'FREE' : `৳ ${shipping.toLocaleString()}`}
                            </span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-400">Tax</span>
                            <span className="text-xs font-light text-zinc-700 tracking-wide">Included</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-400">Payment</span>
                            <span className="text-xs font-light text-zinc-700 tracking-wide">{METHOD_LABEL[method]}</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-baseline border-t border-zinc-100 pt-5 mt-5">
                        <span className="text-[11px] uppercase tracking-[0.2em] font-light text-zinc-600">{payNow ? 'Total to pay' : 'Pay on delivery'}</span>
                        <span className="text-base sm:text-lg font-light text-zinc-800 tracking-wide tabular-nums">৳ {total.toLocaleString()}</span>
                    </div>

                    <button
                        onClick={onPlaceOrder}
                        disabled={isPlacing || disabled}
                        className="w-full mt-8 py-3.5 bg-zinc-900 hover:bg-zinc-700 text-white text-[10px] uppercase tracking-[0.25em] font-light flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer group"
                    >
                        <AnimatePresence mode="wait">
                            {isPlacing ? (
                                <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        {[0, 1, 2].map((i) => (
                                            <motion.span key={i} className="w-1 h-1 bg-white rounded-full block" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
                                        ))}
                                    </div>
                                    <span>Processing...</span>
                                </motion.div>
                            ) : (
                                <motion.div key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                                    {payNow ? <Lock className="w-3.5 h-3.5" /> : null}
                                    <span>{payNow ? `Pay ৳ ${total.toLocaleString()}` : 'Place Order'}</span>
                                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>

                    {errorMessage && (
                        <div role="alert" className="mt-4 flex items-start justify-between gap-3 border border-red-100 bg-red-50/60 px-4 py-3">
                            <p className="text-[11px] font-light text-red-600 tracking-wide leading-relaxed">{errorMessage}</p>
                            <button onClick={onDismissError} className="text-red-400 hover:text-red-600 cursor-pointer" aria-label="Dismiss">
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    )}

                    <div className="mt-7 pt-6 border-t border-zinc-100 space-y-4">
                        <div className="flex items-start gap-3">
                            <Truck className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.2em] font-light text-zinc-500">Express Delivery</p>
                                <p className="text-[10px] font-light text-zinc-400 tracking-wide leading-relaxed mt-1">Estimated: 2–3 Business Days</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <ShieldCheck className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.2em] font-light text-zinc-500">Easy Returns</p>
                                <p className="text-[10px] font-light text-zinc-400 tracking-wide leading-relaxed mt-1">14-day returns on eligible items</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </aside>
    );
};

export default PaymentSummary;