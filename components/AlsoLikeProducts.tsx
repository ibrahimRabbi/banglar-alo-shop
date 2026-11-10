'use client';
import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/data/products';
import { Category } from '@/types';

interface AlsoLikeProductsProps {
  currentProductId?: string;
  /** Same category-r product age dekhabe */
  category?: Category;
  limit?: number;
}

export const AlsoLikeProducts: React.FC<AlsoLikeProductsProps> = ({ currentProductId, category, limit = 12 }) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const others = PRODUCTS.filter((p) => p._id !== currentProductId);
  const recommended = [
    ...others.filter((p) => p.category === category),
    ...others.filter((p) => p.category !== category),
  ].slice(0, limit);

  const checkScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scroll = (direction: 'left' | 'right') => {
    const el = sliderRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    setTimeout(checkScroll, 350);
  };

  if (recommended.length === 0) return null;

  return (
    <div className="w-[92%] sm:w-[88%] md:w-[85%] lg:w-[90%] xl:w-[80%] mx-auto py-12 sm:py-16 lg:py-20">
      <div className="text-center mb-8 sm:mb-10 lg:mb-12">
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-zinc-400 font-light mb-2 sm:mb-3">Recommendations</p>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.15em] sm:tracking-[0.2em] text-zinc-800">You May Also Like</h2>
        <div className="flex items-center justify-center gap-2 mt-4 sm:mt-5">
          <div className="w-8 h-px bg-zinc-200" />
          <div className="w-2 h-px bg-zinc-400" />
          <div className="w-8 h-px bg-zinc-200" />
        </div>
      </div>

      <div className="relative group">
        <div ref={sliderRef} onScroll={checkScroll} className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x pb-4">
          {recommended.map((item) => (
            <div key={item._id} className="w-[200px] sm:w-[260px] md:w-[280px] lg:w-[300px] flex-shrink-0 snap-start">
              <ProductCard data={item} compactHeight={true} />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          className={`absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white shadow-md border border-zinc-200 flex items-center justify-center transition-all duration-200 z-10 ${canScrollLeft ? 'opacity-90 hover:opacity-100 hover:bg-zinc-50' : 'opacity-0 pointer-events-none'
            }`}
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-4 h-4 text-zinc-700" />
        </button>
        <button
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className={`absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white shadow-md border border-zinc-200 flex items-center justify-center transition-all duration-200 z-10 ${canScrollRight ? 'opacity-90 hover:opacity-100 hover:bg-zinc-50' : 'opacity-0 pointer-events-none'
            }`}
          aria-label="Scroll right"
        >
          <ChevronRight className="w-4 h-4 text-zinc-700" />
        </button>
      </div>
    </div>
  );
};

export default AlsoLikeProducts;