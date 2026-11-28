
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  ArrowRight,
  Star,
} from 'lucide-react';

import { SEARCH_SUGGESTIONS } from '@/utils/search';
import { useUiPanel } from '@/utils/Useshop';
import { useSearchProductQuery } from '@/redux/features/products/productApi';

interface SearchModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

interface SearchProduct {
  _id: string;
  title: string;
  price: number;
  previous_price?: number;
  coverImage: string;
  category: string;
  rating?: number;
  reviewsCount?: number;
  badge?: string;
}

interface SearchResponse {
  success: boolean;
  status: number;
  message: string;
  data: SearchProduct[];
  meta: {
    totalDocument: number;
    pageNumber: number;
    limitValue: number;
  };
}

const MAX_LIVE_RESULTS = 6;
const SEARCH_LIMIT = 6;

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
}) => {
  const router = useRouter();

  const [term, setTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);

  const [panelOpen, setPanelOpen] = useUiPanel('search');

  const open = isOpen ?? panelOpen;

  const close = () => {
    setPanelOpen(false);
    onClose?.();
  };

  const closeRef = useRef(close);
  closeRef.current = close;

  // Debounce search input
  useEffect(() => {
    const keyword = term.trim();

    if (!keyword) {
      setDebouncedTerm('');
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedTerm(keyword);
    }, 300);

    return () => clearTimeout(timer);
  }, [term]);

  // Redux live search
  const {
    data: response,
    isLoading,
    isFetching,
    isError,
  } = useSearchProductQuery(
    {
      search: debouncedTerm,
      page: 1,
      limit: SEARCH_LIMIT,
    },
    {
      skip: !open || !debouncedTerm,
    }
  );

  const result = response as SearchResponse | undefined;

  const products = result?.data ?? [];
  const totalProducts = result?.meta?.totalDocument ?? 0;

  const hasQuery = term.trim().length > 0;
  const isWaitingForDebounce =
    term.trim() !== debouncedTerm && hasQuery;

  // Focus, body scroll lock and Escape key
  useEffect(() => {
    if (!open) {
      setTerm('');
      setDebouncedTerm('');
      return;
    }

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!open) return null;

  // Navigate to full search page
  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();

    const keyword = term.trim();

    if (!keyword) {
      inputRef.current?.focus();
      return;
    }

    router.push(
      `/search?q=${encodeURIComponent(keyword)}&page=1`
    );

    close();
  };

  // Navigate to product details
  const viewProduct = (product: SearchProduct) => {
    router.push(
      `/details?id=${encodeURIComponent(product._id)}`
    );

    close();
  };

  const showLoading =
    hasQuery &&
    (isWaitingForDebounce || isLoading || isFetching);

  const showResults =
    hasQuery &&
    !showLoading &&
    !isError;

  return (
    <div
      className="fixed inset-0 z-[150] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={close}
      />

      {/* Modal Container */}
      <div className="relative min-h-screen flex items-start justify-center pt-16 sm:pt-24 px-4 pb-12 pointer-events-none">
        <div className="relative bg-white w-full max-w-2xl shadow-2xl border border-zinc-300 p-6 sm:p-8 z-10 pointer-events-auto">

          {/* Search Input */}
          <form
            onSubmit={submit}
            className="relative border-b-2 border-zinc-900 pb-3 flex items-center gap-2"
          >
            <Search className="w-5 h-5 text-zinc-400 shrink-0" />

            <input
              ref={inputRef}
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="SEARCH PRODUCTS, BRANDS, CATEGORIES..."
              aria-label="Search products"
              className="w-full min-w-0 text-xs sm:text-sm uppercase tracking-wider font-light text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />

            {term && (
              <button
                type="button"
                onClick={() => setTerm('')}
                className="text-zinc-400 hover:text-zinc-900 text-xs uppercase tracking-wider px-1 cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}

            <button
              type="submit"
              disabled={!term.trim()}
              className="bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light px-3.5 py-2 hover:bg-zinc-700 transition-colors cursor-pointer shrink-0 disabled:opacity-40"
            >
              Search
            </button>

            <button
              type="button"
              onClick={close}
              className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer shrink-0"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </form>

          {/* Trending Keywords */}
          {!hasQuery && (
            <div className="mt-5 flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 mr-1 font-light">
                Trending:
              </span>

              {SEARCH_SUGGESTIONS.map((keyword) => (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => setTerm(keyword)}
                  className="text-[10px] uppercase tracking-wider text-zinc-600 bg-zinc-50 hover:bg-zinc-200 border border-zinc-200 px-2.5 py-1 font-light transition-colors cursor-pointer"
                >
                  {keyword}
                </button>
              ))}
            </div>
          )}

          {/* Live Search Results */}
          <div className="mt-6 max-h-[58vh] overflow-y-auto divide-y divide-zinc-100 pr-1">

            {/* Initial State */}
            {!hasQuery && (
              <div className="py-8 text-center text-zinc-400">
                <p className="text-xs font-light tracking-wide">
                  Type any keyword to search across all products.
                </p>
              </div>
            )}

            {/* Loading State */}
            {showLoading && (
              <div className="space-y-4 py-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 animate-pulse"
                  >
                    <div className="w-14 h-14 bg-zinc-100 shrink-0" />

                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-zinc-100 w-3/4" />
                      <div className="h-2 bg-zinc-100 w-1/3" />
                    </div>

                    <div className="h-3 bg-zinc-100 w-14" />
                  </div>
                ))}
              </div>
            )}

            {/* Error State */}
            {hasQuery && !showLoading && isError && (
              <div className="py-12 text-center text-zinc-400">
                <p className="text-xs uppercase tracking-widest font-light">
                  Something went wrong
                </p>

                <p className="text-[11px] font-light mt-1">
                  Unable to retrieve search results.
                </p>
              </div>
            )}

            {/* No Results */}
            {showResults && products.length === 0 && (
              <div className="py-12 text-center text-zinc-400">
                <p className="text-xs uppercase tracking-widest font-light">
                  No matching products found for &quot;{term.trim()}&quot;
                </p>

                <p className="text-[11px] font-light mt-1">
                  Try keywords like headphones, espresso, or hoodie.
                </p>
              </div>
            )}

            {/* Products */}
            {showResults && products.length > 0 && (
              <div className="space-y-2">

                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-light mb-1">
                  Showing {Math.min(products.length, MAX_LIVE_RESULTS)} of {totalProducts} {totalProducts === 1 ? 'Product' : 'Products'}
                </p>

                {products.slice(0, MAX_LIVE_RESULTS).map((product) => (
                  <button
                    key={product._id}
                    type="button"
                    onClick={() => viewProduct(product)}
                    className="w-full flex items-center gap-4 py-3 group cursor-pointer hover:bg-zinc-50 px-2 transition-colors text-left"
                  >
                    {/* Product Image */}
                    <div className="w-14 h-14 bg-zinc-100 overflow-hidden flex-shrink-0 border border-zinc-200">
                      <img
                        src={product.coverImage}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Product Information */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs uppercase tracking-wider font-light text-zinc-900 truncate group-hover:text-black">
                        {product.title}
                      </h4>

                      <div className="flex items-center gap-2 text-[10px] text-zinc-400 mt-0.5">
                        <span className="uppercase text-zinc-700 font-normal">
                          {product.category}
                        </span>

                        {product.rating !== undefined && product.rating > 0 && (
                          <>
                            <span>·</span>

                            <span className="flex items-center text-zinc-700">
                              <Star className="w-2.5 h-2.5 fill-zinc-900 text-zinc-900 mr-0.5" />
                              {product.rating}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex-shrink-0 flex items-center gap-3">
                      <span className="text-xs font-normal text-zinc-900 tabular-nums">
                        ৳ {product.price.toLocaleString('en-BD')}
                      </span>

                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}

                {/* View All Results */}
                <button
                  type="button"
                  onClick={() => submit()}
                  className="w-full mt-2 py-3 border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white text-[10px] uppercase tracking-[0.25em] font-light transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>
                    View all {totalProducts} {totalProducts === 1 ? 'result' : 'results'}
                  </span>

                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
