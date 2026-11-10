'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';

interface ProductImageSliderProps {
    images: string[];
    alt: string;
    fallback?: string;
}

const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
};

const SWIPE_THRESHOLD = 60;

const ProductImageSlider: React.FC<ProductImageSliderProps> = ({ images, alt, fallback }) => {
    const list = images && images.length > 0 ? images : fallback ? [fallback] : [];
    const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
    const [zoom, setZoom] = useState(false);
    const [origin, setOrigin] = useState('50% 50%');
    const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const paginate = useCallback(
        (dir: number) => {
            if (list.length < 2) return;
            setPage(([i]) => [(i + dir + list.length) % list.length, dir]);
        },
        [list.length]
    );

    const goTo = (i: number) => setPage(([cur]) => [i, i > cur ? 1 : -1]);

    // Keyboard arrows
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') paginate(-1);
            if (e.key === 'ArrowRight') paginate(1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [paginate]);

    // Keep active thumbnail visible
    useEffect(() => {
        thumbRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }, [index]);

    const handleDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.x < -SWIPE_THRESHOLD) paginate(1);
        else if (info.offset.x > SWIPE_THRESHOLD) paginate(-1);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setOrigin(`${x}% ${y}%`);
        setZoom(true);
    };

    if (list.length === 0) {
        return <div className="w-full aspect-[4/5] bg-zinc-100" />;
    }

    return (
        <div className="w-full flex flex-col-reverse lg:flex-row gap-3">
            {/* Thumbnails */}
            {list.length > 1 && (
                <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto lg:max-h-[640px] scrollbar-hide lg:w-20 shrink-0">
                    {list.map((img, i) => (
                        <button
                            key={`${img}-${i}`}
                            ref={(el) => {
                                thumbRefs.current[i] = el;
                            }}
                            onClick={() => goTo(i)}
                            aria-label={`Show image ${i + 1}`}
                            className={`relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-zinc-100 border transition-all duration-200 ${i === index ? 'border-zinc-900' : 'border-transparent opacity-60 hover:opacity-100'
                                }`}
                        >
                            <img src={img} alt={`${alt} thumbnail ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </button>
                    ))}
                </div>
            )}

            {/* Main slider */}
            <div className="relative flex-1 group">
                <div
                    className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-100 select-none"
                    onPointerMove={handlePointerMove}
                    onPointerLeave={() => setZoom(false)}
                >
                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                            key={index}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                            drag={list.length > 1 ? 'x' : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.2}
                            onDragEnd={handleDragEnd}
                            className="absolute inset-0 cursor-zoom-in"
                        >
                            <img
                                src={list[index]}
                                alt={`${alt} - view ${index + 1}`}
                                draggable={false}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-200 ease-out"
                                style={{ transform: zoom ? 'scale(2)' : 'scale(1)', transformOrigin: origin }}
                            />
                        </motion.div>
                    </AnimatePresence>

                    {list.length > 1 && (
                        <>
                            <button
                                onClick={() => paginate(-1)}
                                aria-label="Previous image"
                                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-white/90 hover:bg-white shadow-sm text-zinc-800 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => paginate(1)}
                                aria-label="Next image"
                                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-white/90 hover:bg-white shadow-sm text-zinc-800 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>

                            <div className="absolute bottom-3 right-3 z-10 bg-zinc-900/80 text-white text-[10px] tracking-widest px-2 py-1 tabular-nums">
                                {index + 1} / {list.length}
                            </div>
                        </>
                    )}
                </div>

                {/* Dots (mobile) */}
                {list.length > 1 && (
                    <div className="flex justify-center gap-1.5 mt-3 lg:hidden">
                        {list.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => goTo(i)}
                                aria-label={`Go to image ${i + 1}`}
                                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-zinc-900' : 'w-1.5 bg-zinc-300'}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductImageSlider;