'use client';
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_SLIDES } from '@/data/storeContent';
import { useSetDepartment } from '@/utils/Useshop';

const slides = HERO_SLIDES;
const autoPlayMs = 6500;

export const HeroCarousel: React.FC = () => {
    const onShop = useSetDepartment();
    const onViewDeals = () =>
        document.getElementById('mega-offers-section')?.scrollIntoView({ behavior: 'smooth' });
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (slides.length < 2) return;
        const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), autoPlayMs);
        return () => clearInterval(timer);
    }, [slides.length, autoPlayMs]);

    const slide = slides[current];
    if (!slide) return null;

    return (
        <section className="relative w-full h-[78vh] sm:h-[84vh] lg:h-[88vh] bg-zinc-950 overflow-hidden text-white mt-14 sm:mt-16 lg:mt-25">
            <AnimatePresence mode="wait">
                <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="absolute inset-0"
                >
                    <img src={slide.image} alt={slide.title} className="w-full h-full object-cover object-center" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 w-[94%] sm:w-[92%] h-full mx-auto flex flex-col justify-end pb-14 sm:pb-20">
                <div className="max-w-2xl">
                    <motion.div key={`sub-${slide.id}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
                        className="inline-block bg-white/10 backdrop-blur-xs px-2.5 py-1 text-[10px] uppercase tracking-[0.3em] text-zinc-200 font-light mb-2.5 border border-white/20">
                        {slide.subtitle}
                    </motion.div>

                    <motion.h2 key={`title-${slide.id}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-2xl sm:text-4xl lg:text-5xl font-light uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white leading-tight">
                        {slide.title}
                    </motion.h2>

                    <motion.p key={`tag-${slide.id}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-xs sm:text-sm font-light text-zinc-300 tracking-wide mt-3 max-w-lg leading-relaxed hidden sm:block">
                        {slide.tagline}
                    </motion.p>

                    <motion.div key={`btn-${slide.id}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4">
                        <button onClick={() => onShop(slide?.linkDepartment)}
                            className="bg-white text-zinc-950 hover:bg-zinc-100 px-6 sm:px-8 py-3.5 sm:py-4 text-[10px] sm:text-xs uppercase tracking-[0.25em] font-light transition-all active:scale-95 cursor-pointer shadow-md">
                            {slide.cta}
                        </button>
                        {onViewDeals && (
                            <button onClick={onViewDeals}
                                className="border border-white/40 hover:border-white text-white px-5 sm:px-6 py-3.5 sm:py-4 text-[10px] sm:text-xs uppercase tracking-[0.25em] font-light transition-all backdrop-blur-xs cursor-pointer">
                                View Today&apos;s Deals
                            </button>
                        )}
                    </motion.div>
                </div>

                <div className="absolute right-0 bottom-14 sm:bottom-20 flex items-center gap-3">
                    <button onClick={() => setCurrent((p) => (p === 0 ? slides.length - 1 : p - 1))}
                        className="w-9 h-9 sm:w-10 sm:h-10 border border-white/30 hover:border-white text-white flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer" aria-label="Previous slide">
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2 px-2">
                        {slides.map((s, idx) => (
                            <button key={s.id} onClick={() => setCurrent(idx)}
                                className={`h-1 transition-all duration-300 ${current === idx ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/70'}`}
                                aria-label={`Go to slide ${idx + 1}`} />
                        ))}
                    </div>
                    <button onClick={() => setCurrent((p) => (p + 1) % slides.length)}
                        className="w-9 h-9 sm:w-10 sm:h-10 border border-white/30 hover:border-white text-white flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer" aria-label="Next slide">
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroCarousel;