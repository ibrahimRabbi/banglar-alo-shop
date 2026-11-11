'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { Address } from '@/types';
import { showToast } from '@/utils/Toast';
import { useCart } from '@/utils/Useshop';
import CheckoutAddressSection from '@/components/Checkoutaddresssection';
import CheckoutOrderSummary from '@/components/Chekoutsummery';

const GUEST_ADDRESS_KEY = 'guestAddresses';

export default function CheckoutPage() {
    // TODO: asol user/auth state diye replace koro (ekhon shudhu placeholder).
    // true korle order place flow test kora jay; false thakle "Complete Purchase" sign-in modal khole.
    const isLoggedIn = false;

    const { items } = useCart();
    const [ready, setReady] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    // localStorage theke address load (guest address)
    // TODO: isLoggedIn true hole ekhane API theke user-er address ana hobe
    useEffect(() => {
        try {
            setAddresses(JSON.parse(localStorage.getItem(GUEST_ADDRESS_KEY) || '[]'));
        } catch {
            setAddresses([]);
        }
        setReady(true);
    }, []);

    // Address thakle prothomta auto-select; na thakle modal khule
    useEffect(() => {
        if (!ready) return;
        if (addresses.length > 0) {
            setSelectedAddress((prev) => prev ?? addresses[0]);
            setModalOpen(false);
        } else {
            setModalOpen(true);
        }
    }, [addresses.length, ready]);

    const persist = (list: Address[]) => {
        setAddresses(list);
        try {
            localStorage.setItem(GUEST_ADDRESS_KEY, JSON.stringify(list));
        } catch {
            /* storage full / blocked */
        }
    };

    const handleAddAddress = (values: Omit<Address, '_id'>) => {
        const newAddress: Address = { ...values, _id: Date.now().toString() };
        persist([...addresses, newAddress]);
        setSelectedAddress(newAddress);
        showToast('Address added!', 'success');
    };

    const handleDeleteAddress = (id: string) => {
        const updated = addresses.filter((a) => a._id !== id);
        persist(updated);
        if (selectedAddress?._id === id) setSelectedAddress(updated[0] ?? null);
        showToast('Address deleted successfully', 'info');
    };

    const cartEmpty = ready && items.length === 0 && !orderPlaced;

    return (
        <motion.section className="min-h-screen lg:pt-40 pb-20 bg-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <div className="w-[92%] sm:w-[88%] md:w-[85%] lg:w-[80%] mx-auto">
                <motion.div className="mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <div className="flex items-center gap-3 mb-3">
                        <MapPin className="w-4 h-4 text-zinc-400" />
                        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light">Checkout · Delivery</p>
                    </div>
                </motion.div>

                {!ready && (
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 animate-pulse">
                        <div className="w-full lg:flex-1 h-64 bg-zinc-100" />
                        <div className="w-full lg:w-[340px] xl:w-[380px] h-96 bg-zinc-100" />
                    </div>
                )}

                {cartEmpty && (
                    <div className="py-16 sm:py-20 flex flex-col items-center text-center border border-zinc-100">
                        <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-1">Your bag is empty</p>
                        <p className="text-[11px] font-light text-zinc-400 max-w-xs mb-6">Add something to your bag to continue to checkout.</p>
                        <Link href="/" className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors">
                            Continue Browsing
                        </Link>
                    </div>
                )}

                {ready && !cartEmpty && (
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                        <div className="w-full lg:flex-1">
                            <CheckoutAddressSection
                                addresses={addresses}
                                selectedAddress={selectedAddress}
                                onSelect={setSelectedAddress}
                                onDelete={handleDeleteAddress}
                                onAdd={handleAddAddress}
                                modalOpen={modalOpen}
                                setModalOpen={setModalOpen}
                            />
                        </div>
                        <div className="w-full lg:w-[340px] xl:w-[380px] lg:sticky lg:top-44">
                            <CheckoutOrderSummary isLoggedIn={isLoggedIn} selectedAddress={selectedAddress} onOrderPlaced={() => setOrderPlaced(true)} />
                        </div>
                    </div>
                )}
            </div>
        </motion.section>
    );
}