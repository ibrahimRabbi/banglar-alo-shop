'use client';
import React from 'react';
import { ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import CheckoutAddressModal from './Checkoutaddressmodal';
import type { Address } from '@/types';
import { useUiPanel } from '@/utils/Useshop';

interface Props {
    addresses: Address[];
    selectedAddress: Address | null;
    onSelect: (address: Address) => void;
    onDelete: (id: string) => void;
    onAdd: (address: Omit<Address, '_id'>) => void;
    modalOpen: boolean;
    setModalOpen: (open: boolean) => void;
}

export const CheckoutAddressSection: React.FC<Props> = ({ addresses, selectedAddress, onSelect, onDelete, onAdd, modalOpen, setModalOpen }) => {
    const [, setCartOpen] = useUiPanel('cart');

    return (
        <section className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="border border-zinc-100">
                <div className="px-6 py-4 border-b border-zinc-100">
                    <p className="text-[10px] uppercase tracking-[0.25em] font-light text-zinc-500">Saved Addresses</p>
                </div>

                <div className="p-6 space-y-3">
                    {addresses.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                            <p className="text-[11px] uppercase tracking-[0.25em] font-light text-zinc-400">No addresses saved</p>
                            <button
                                onClick={() => setModalOpen(true)}
                                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-light text-zinc-500 hover:text-zinc-900 transition-colors duration-200 cursor-pointer"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Add New Address
                            </button>
                        </div>
                    )}

                    <AnimatePresence mode="popLayout">
                        {addresses.map((addr) => {
                            const isSelected = selectedAddress?._id === addr._id;
                            return (
                                <motion.div
                                    key={addr._id}
                                    layout
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{ duration: 0.25 }}
                                    onClick={() => onSelect(addr)}
                                    className={`flex items-center gap-4 p-4 sm:p-5 border cursor-pointer group transition-all duration-200 ${isSelected ? 'border-zinc-700 bg-zinc-50' : 'border-zinc-100 hover:border-zinc-300'
                                        }`}
                                >
                                    <div className={`w-4 h-4 rounded-full border flex-shrink-0 flex items-center justify-center transition-all duration-200 ${isSelected ? 'border-zinc-800' : 'border-zinc-300'}`}>
                                        {isSelected && <div className="w-2 h-2 rounded-full bg-zinc-800" />}
                                    </div>

                                    <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3 gap-1.5 md:gap-2">
                                        <span className="text-[11px] uppercase tracking-[0.15em] font-light text-zinc-800">{addr.fullName}</span>
                                        <span className="text-[11px] font-light text-zinc-500 tracking-wide">{addr.phoneNumber}</span>
                                        <span className="text-[11px] font-light text-zinc-500 tracking-wide truncate">
                                            {addr.address}, {addr.district}
                                        </span>
                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete(addr._id);
                                        }}
                                        className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-red-500 transition-all duration-200 cursor-pointer"
                                        aria-label="Delete address"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>

                    {addresses.length > 0 && (
                        <div className="pt-3">
                            <button
                                onClick={() => setModalOpen(true)}
                                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-light text-zinc-400 hover:text-zinc-800 transition-colors duration-200 cursor-pointer"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Add New Address
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>

            <div className="flex items-center pt-2">
                <button
                    onClick={() => setCartOpen(true)}
                    className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-light text-zinc-400 hover:text-zinc-800 transition-colors duration-200 cursor-pointer"
                >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Return to cart
                </button>
            </div>

            <CheckoutAddressModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onAdd={onAdd} />
        </section>
    );
};

export default CheckoutAddressSection;