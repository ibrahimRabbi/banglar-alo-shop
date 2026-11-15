
'use client';

import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight, Zap } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/data/products';
import { useViewProduct } from '@/utils/Useshop';
import { getMegaOffers } from '@/data/productServices';

interface MegaOffersProps {
    endsAt?: Date;
    limit?: number;
}

const useCountdown = (endsAt: Date | null) => {
    const [secs, setSecs] = useState(0);

    useEffect(() => {
        if (!endsAt) return;

        const calculate = () => {
            const remaining = Math.max(
                0,
                Math.floor((endsAt.getTime() - Date.now()) / 1000)
            );

            setSecs(remaining);
        };

        calculate();

        const id = setInterval(calculate, 1000);

        return () => clearInterval(id);
    }, [endsAt]);

    return {
        h: Math.floor(secs / 3600),
        m: Math.floor((secs % 3600) / 60),
        s: secs % 60,
    };
};

const pad = (n: number) => n.toString().padStart(2, '0');

export const MegaOffers: React.FC<MegaOffersProps> = ({
    endsAt,
    limit = 4,
}) => {
    const viewProduct = useViewProduct();

    const [deadline, setDeadline] = useState<Date | null>(
        endsAt ?? null
    );

    useEffect(() => {
        if (endsAt) {
            setDeadline(endsAt);
        } else {
            setDeadline(new Date(Date.now() + 12 * 3600 * 1000));
        }
    }, [endsAt]);

    const { h, m, s } = useCountdown(deadline);

    const offers = getMegaOffers(PRODUCTS);

    return (
        <section
            id="mega-offers-section"
            className="py-14 sm:py-20 bg-zinc-50 border-b border-zinc-200"
        >
            <div className="w-[94%] sm:w-[92%] mx-auto">
                <div className="bg-zinc-900 text-white p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">

                    <div className="relative z-10 space-y-2">
                        <div className="flex items-center gap-2 text-zinc-400 text-[10px] uppercase tracking-[0.3em]">
                            <Zap className="w-3.5 h-3.5 text-white fill-white" />
                            <span>
                                Today&apos;s Lightning Deals · Mega Offers
                            </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-white">
                            Limited-Time Super Savings
                        </h2>

                        <p className="text-xs text-zinc-300 font-light tracking-wide max-w-xl leading-relaxed">
                            Top-rated clothing, grocery, electronics, home
                            appliances and self-care at steep promotional
                            discounts.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-4 bg-zinc-800/90 p-3 sm:p-4 border border-zinc-700/80 backdrop-blur-xs">
                        <div className="flex items-center gap-2 text-zinc-300">
                            <Clock className="w-4 h-4 text-zinc-400" />
                            <span className="text-[10px] uppercase tracking-[0.2em] font-light">
                                Deal Closes In:
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm tracking-wider font-light tabular-nums">
                            <span className="bg-zinc-950 px-2 py-1 text-white border border-zinc-800">
                                {pad(h)}h
                            </span>

                            <span className="text-zinc-500">:</span>

                            <span className="bg-zinc-950 px-2 py-1 text-white border border-zinc-800">
                                {pad(m)}m
                            </span>

                            <span className="text-zinc-500">:</span>

                            <span className="bg-zinc-950 px-2 py-1 text-white border border-zinc-800">
                                {pad(s)}s
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {offers.slice(0, limit).map((product) => (
                        <ProductCard
                            key={product._id}
                            data={product}
                        />
                    ))}
                </div>

                <div className="mt-8 sm:mt-10 p-5 bg-white border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-light">
                            Traditional Marketplace Guarantee
                        </p>

                        <h4 className="text-xs sm:text-sm uppercase tracking-[0.14em] font-light text-zinc-900 mt-1">
                            Cash on Delivery (COD) · Free Return Within 14 Days · Official Manufacturer Warranties
                        </h4>
                    </div>

                    {offers[0] && (
                        <button
                            onClick={() => viewProduct(offers[0])}
                            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-light text-zinc-900 hover:text-white py-2.5 px-4 border border-zinc-900 hover:bg-zinc-900 transition-colors cursor-pointer shrink-0"
                        >
                            <span>Inspect All Flash Deals</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MegaOffers;
