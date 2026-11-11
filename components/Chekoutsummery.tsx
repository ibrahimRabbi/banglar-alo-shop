'use client';
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Truck, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import EmailCaptureModal from '@/components/EmailCaptureModal';
import type { Address } from '@/types';
import { clearCart } from '@/utils/Cartservice';
import { showToast } from '@/utils/Toast';
import { useCart } from '@/utils/Useshop';

export const FREE_SHIPPING_THRESHOLD = 3000;

/** Dhaka = 70, baki district = 120, ৳ 3,000+ order-e free */
export const calcShipping = (subtotal: number, district?: string) => {
    if (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
    return district?.trim().toLowerCase() === 'dhaka' ? 70 : 120;
};

// TODO: backend ready hole ei function-er bhitor-e real API call (fetch/axios) boshao.
// Ekhon shudhu 201 response simulate kore.
const createOrder = async (_orderData: unknown): Promise<{ status: number; data: { _id: string } }> => {
    await new Promise((r) => setTimeout(r, 800));
    return { status: 201, data: { _id: `ORD-${Date.now()}` } };
};

interface Props {
    isLoggedIn: boolean;
    selectedAddress: Address | null;
    onOrderPlaced?: () => void;
}

export const CheckoutOrderSummary: React.FC<Props> = ({ isLoggedIn, selectedAddress, onOrderPlaced }) => {
    const router = useRouter();
    const { items, count, subtotal } = useCart();
    const [isOrdering, setIsOrdering] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [authModalOpen, setAuthModalOpen] = useState(false);

    const shipping = selectedAddress ? calcShipping(subtotal, selectedAddress.district) : 0;
    const total = subtotal + shipping;

    const purchaseHandler = async () => {
        if (!isLoggedIn) {
            setAuthModalOpen(true);
            return;
        }
        if (!selectedAddress?._id) {
            showToast('Please select a delivery address before proceeding.', 'error');
            return;
        }
        if (items.length === 0) {
            showToast('Your cart is empty.', 'error');
            return;
        }

        setIsOrdering(true);
        setErrorMessage(null);
        const orderData = {
            items,
            totalItems: count,
            subtotal,
            totalAmount: total,
            shippingCharge: shipping,
            deliverDetails: selectedAddress._id,
            address: selectedAddress,
        };

        try {
            const res = await createOrder(orderData);
            if (res.status === 201) {
                showToast('Order completed successfully', 'success');
                onOrderPlaced?.();
                clearCart();

                // GTM purchase event (dataLayer na thakle kichu hoy na)
                const w = window as unknown as { dataLayer?: unknown[] };
                w.dataLayer = w.dataLayer || [];
                w.dataLayer.push({ ecommerce: null });
                w.dataLayer.push({
                    event: 'purchase',
                    ecommerce: {
                        transaction_id: res.data._id,
                        currency: 'BDT',
                        value: total,
                        items: orderData.items.map((i) => ({ item_id: i.productId, item_name: i.title, price: i.price, quantity: i.quantity })),
                    },
                });

                setTimeout(() => router.replace('/success'), 1000);
                return;  
            }
        } catch (err) {
            setErrorMessage((err as Error)?.message || 'You have a pending order. Please wait for a while.');
        }
        setIsOrdering(false);
    };

    return (
        <aside className="w-full">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }} className="space-y-4">
                <div className="border border-zinc-100 p-6 sm:p-8">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light mb-1.5">Summary</p>
                    <h2 className="text-base sm:text-lg font-light uppercase tracking-[0.15em] text-zinc-800">Order Total</h2>
                    <div className="flex items-center gap-2 mt-3 mb-6">
                        <div className="w-8 h-px bg-zinc-200" />
                        <div className="w-2 h-px bg-zinc-300" />
                    </div>

                    {/* Bag items */}
                    {items.length > 0 && (
                        <ul className="mb-6 pb-6 border-b border-zinc-100 space-y-4 max-h-64 overflow-y-auto">
                            {items.map((item) => (
                                <li key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-3">
                                    <div className="w-12 h-16 bg-zinc-100 flex-shrink-0 overflow-hidden">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[11px] uppercase tracking-[0.12em] font-light text-zinc-800 truncate">{item.title}</p>
                                        <p className="text-[10px] font-light text-zinc-400 mt-0.5 tracking-wide">
                                            {item.color} · {item.size} × {item.quantity}
                                        </p>
                                    </div>
                                    <p className="text-xs font-light text-zinc-700 tabular-nums">৳ {(item.price * item.quantity).toLocaleString()}</p>
                                </li>
                            ))}
                        </ul>
                    )}

                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-400">Subtotal ({count})</span>
                            <span className="text-xs font-light text-zinc-700 tracking-wide tabular-nums">৳ {subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-400">Shipping</span>
                            <span className="text-xs font-light text-zinc-700 tracking-wide tabular-nums">
                                {!selectedAddress ? <span className="text-zinc-300">Select address</span> : shipping === 0 ? 'FREE' : `৳ ${shipping.toLocaleString()}`}
                            </span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-400">Tax</span>
                            <span className="text-xs font-light text-zinc-700 tracking-wide">Included</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-baseline border-t border-zinc-100 pt-5 mt-5">
                        <span className="text-[11px] uppercase tracking-[0.2em] font-light text-zinc-600">Total</span>
                        <span className="text-base sm:text-lg font-light text-zinc-800 tracking-wide tabular-nums">৳ {total.toLocaleString()}</span>
                    </div>

                    <button
                        onClick={purchaseHandler}
                        disabled={isOrdering}
                        className="gtm-purchase w-full mt-8 py-3.5 bg-zinc-900 hover:bg-zinc-700 text-white text-[10px] uppercase tracking-[0.25em] font-light flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer group"
                    >
                        <AnimatePresence mode="wait">
                            {isOrdering ? (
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
                                    <span>Complete Purchase</span>
                                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>

                    {!isLoggedIn && <p className="text-[10px] font-light text-zinc-400 tracking-wide text-center mt-3">Sign in is required to place your order.</p>}

                    {errorMessage && (
                        <div role="alert" className="mt-4 flex items-start justify-between gap-3 border border-red-100 bg-red-50/60 px-4 py-3">
                            <p className="text-[11px] font-light text-red-600 tracking-wide leading-relaxed">{errorMessage}</p>
                            <button onClick={() => setErrorMessage(null)} className="text-red-400 hover:text-red-600 cursor-pointer" aria-label="Dismiss">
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
                                <p className="text-[10px] uppercase tracking-[0.2em] font-light text-zinc-500">Secure Checkout</p>
                                <p className="text-[10px] font-light text-zinc-400 tracking-wide leading-relaxed mt-1">Cash on Delivery · 14-day easy returns</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Auth Required Modal */}
            <EmailCaptureModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
        </aside>
    );
};

export default CheckoutOrderSummary;