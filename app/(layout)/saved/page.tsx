'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, Heart, Trash2 } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import AlsoLikeProducts from '@/components/AlsoLikeProducts';
import { PRODUCTS } from '@/data/products';
import type { Product, WishlistItem } from '@/types';
import { showToast } from '@/utils/Toast';
import { toggleWishlist, wishlistStore } from '@/utils/WishList';
import { useWishlist } from '@/utils/Useshop';

interface SavedEntry {
    saved: WishlistItem;
    product?: Product; // products.ts-e na thakle (remove hoye gele) undefined
}

export const SavedProducts: React.FC = () => {
    const wishlist = useWishlist();
    // localStorage client-e porhe, tai hydrate hobar age empty-state flash na kore skeleton dekhai
    const [ready, setReady] = useState(false);
    useEffect(() => setReady(true), []);

    const entries: SavedEntry[] = useMemo(
        () =>
            [...wishlist].reverse().map((saved) => ({
                saved,
                product: PRODUCTS.find((p) => p._id === saved._id && p.isActive !== false),
            })),
        [wishlist]
    );

    const handleClearAll = () => {
        wishlistStore.set([]);
        showToast('Saved items cleared.', 'info');
    };

    return (
        <section className="min-h-screen pt-40 lg:pt-44 pb-16 bg-white">
            <div className="w-[94%] sm:w-[92%] mx-auto">
                {/* Back */}
                <div className="mb-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-zinc-400 hover:text-zinc-800 transition-colors group"
                    >
                        <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Storefront</span>
                    </Link>
                </div>

                {/* Header */}
                <div className="text-center mb-10 sm:mb-12">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400 font-light mb-2">Your Collection</p>
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-zinc-900">
                        Saved Items{ready && entries.length > 0 ? ` (${entries.length})` : ''}
                    </h1>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-8 h-px bg-zinc-200" />
                        <div className="w-2 h-px bg-zinc-400" />
                        <div className="w-8 h-px bg-zinc-200" />
                    </div>
                    <p className="text-xs font-light text-zinc-500 tracking-wide mt-4">Pieces you&apos;ve saved on this device. Tap a card to view details.</p>
                </div>

                {/* Loading skeleton */}
                {!ready && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 animate-pulse">
                        {[0, 1, 2, 3].map((i) => (
                            <div key={i}>
                                <div className="h-[260px] sm:h-[340px] lg:h-[420px] bg-zinc-100" />
                                <div className="h-3 w-3/4 bg-zinc-100 mt-3" />
                                <div className="h-3 w-1/3 bg-zinc-100 mt-2" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty */}
                {ready && entries.length === 0 && (
                    <div className="py-16 sm:py-20 flex flex-col items-center text-center text-zinc-400">
                        <Heart className="w-12 h-12 stroke-[1] mb-4 text-zinc-300" />
                        <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-1">Nothing saved yet</p>
                        <p className="text-[11px] font-light text-zinc-400 max-w-xs mb-6">Tap the heart on any product to keep it here for later.</p>
                        <Link
                            href="/"
                            className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors"
                        >
                            Continue Browsing
                        </Link>
                    </div>
                )}

                {/* Grid */}
                {ready && entries.length > 0 && (
                    <>
                        <div className="flex items-center justify-between border-y border-zinc-100 py-3 mb-8 sm:mb-10">
                            <p className="text-[11px] uppercase tracking-[0.2em] font-light text-zinc-500">
                                {entries.length} {entries.length === 1 ? 'item' : 'items'}
                            </p>
                            <button
                                onClick={handleClearAll}
                                className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-light text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Clear all</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                            {entries.map(({ saved, product }) =>
                                product ? (
                                    <ProductCard key={saved._id} data={product} />
                                ) : (
                                    // product products.ts theke soriye gele: saved snapshot dekhai
                                    <div key={saved._id} className="w-full text-left">
                                        <div className="h-[260px] sm:h-[340px] md:h-[420px] lg:h-[500px] bg-zinc-100 relative overflow-hidden">
                                            <img src={saved.coverImage} alt={saved.title} className="w-full h-full object-cover opacity-40 grayscale" referrerPolicy="no-referrer" />
                                            <div className="absolute top-2.5 left-2.5 bg-white/95 px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] font-light text-zinc-900 border border-zinc-200/50">
                                                Unavailable
                                            </div>
                                        </div>
                                        <div className="mt-2 sm:mt-3 flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <h3 className="uppercase tracking-[0.12em] font-light text-zinc-500 truncate text-[10px] sm:text-xs">{saved.title}</h3>
                                                <p className="text-[10px] sm:text-xs font-light text-zinc-400 mt-1">৳ {saved.price.toLocaleString()}</p>
                                            </div>
                                            <button
                                                onClick={() => toggleWishlist(saved)}
                                                className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-zinc-100 rounded-sm transition-all active:scale-90"
                                                aria-label="Remove from saved"
                                            >
                                                <Heart className="w-4 h-4 fill-zinc-800 text-zinc-800" />
                                            </button>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    </>
                )}
            </div>

            <div className="mt-16 sm:mt-24 border-t border-zinc-100">
                <AlsoLikeProducts />
            </div>
        </section>
    );
};

export default SavedProducts;