'use client';
import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, Star } from 'lucide-react';
import type { DepartmentType } from '@/types';
import { DEPARTMENTS, getDepartmentKey } from '@/data/storeContent';
import { SEARCH_SUGGESTIONS, searchCatalog, searchHref } from '@/utils/search';
import { useUiPanel, useViewProduct } from '@/utils/Useshop';

interface SearchModalProps {
  /** Dile controlled hoy. Na dile 'search' panel (openPanel('search')) diye khole. */
  isOpen?: boolean;
  onClose?: () => void;
}

const MAX_LIVE_RESULTS = 6;

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const viewProduct = useViewProduct();
  const [term, setTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<DepartmentType>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  const [panelOpen, setPanelOpen] = useUiPanel('search');
  const open = isOpen ?? panelOpen;
  const close = () => {
    setPanelOpen(false);
    onClose?.();
  };
  const closeRef = useRef(close);
  closeRef.current = close;

  // Live search (typing-er shathe shathe)
  const deferredTerm = useDeferredValue(term);
  const hasQuery = deferredTerm.trim().length > 0;
  const results = useMemo(() => searchCatalog(deferredTerm, { department: selectedDept }), [deferredTerm, selectedDept]);

  // Khulle focus + body scroll lock + Esc; bondho hole reset
  useEffect(() => {
    if (!open) {
      setTerm('');
      setSelectedDept('all');
      return;
    }
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  const showResults = hasQuery || selectedDept !== 'all';
  const deptLabel = DEPARTMENTS.find((d) => d.key === selectedDept)?.label;

  // Final search: Enter / "Search" button -> /search page
  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = term.trim();
    if (!q && selectedDept === 'all') {
      inputRef.current?.focus();
      return;
    }
    router.push(searchHref(q, selectedDept));
    close();
  };

  const labelOf = (p: Parameters<typeof getDepartmentKey>[0]) => {
    const key = getDepartmentKey(p);
    return DEPARTMENTS.find((d) => d.key === key)?.label ?? '';
  };

  return (
    <div className="fixed inset-0 z-[150] overflow-y-auto" role="dialog" aria-modal="true" aria-label="Search products">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200" onClick={close} />

      {/* Modal Container */}
      <div className="relative min-h-screen flex items-start justify-center pt-16 sm:pt-24 px-4 pb-12 pointer-events-none">
        <div className="relative bg-white w-full max-w-2xl shadow-2xl border border-zinc-300 p-6 sm:p-8 z-10 pointer-events-auto">
          {/* Search input */}
          <form onSubmit={submit} className="relative border-b-2 border-zinc-900 pb-3 flex items-center gap-2">
            <Search className="w-5 h-5 text-zinc-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="SEARCH PRODUCTS, BRANDS, CATEGORIES..."
              aria-label="Search"
              className="w-full text-xs sm:text-sm uppercase tracking-wider font-light text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
            {term && (
              <button type="button" onClick={() => setTerm('')} className="text-zinc-400 hover:text-zinc-900 text-xs uppercase tracking-wider px-1 cursor-pointer">
                Clear
              </button>
            )}
            <button type="submit" className="bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light px-3.5 py-2 hover:bg-zinc-700 transition-colors cursor-pointer shrink-0">
              Search
            </button>
            <button type="button" onClick={close} className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer shrink-0" aria-label="Close search">
              <X className="w-5 h-5" />
            </button>
          </form>

          {/* Department filter chips */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 mr-1 font-light">In Dept:</span>
            {([{ key: 'all' as DepartmentType, label: 'All' }, ...DEPARTMENTS.map((d) => ({ key: d.key as DepartmentType, label: d.label }))]).map((dept) => (
              <button
                key={dept.key}
                type="button"
                onClick={() => setSelectedDept(dept.key)}
                className={`text-[9px] uppercase tracking-wider px-2 py-0.5 transition-colors cursor-pointer ${selectedDept === dept.key ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                  }`}
              >
                {dept.label}
              </button>
            ))}
          </div>

          {/* Trending keywords */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 mr-1 font-light">Trending:</span>
            {SEARCH_SUGGESTIONS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setTerm(kw)}
                className="text-[10px] uppercase tracking-wider text-zinc-600 bg-zinc-50 hover:bg-zinc-200 border border-zinc-200 px-2.5 py-0.5 font-light transition-colors cursor-pointer"
              >
                {kw}
              </button>
            ))}
          </div>

          {/* Live results */}
          <div className="mt-6 max-h-[58vh] overflow-y-auto divide-y divide-zinc-100 pr-1">
            {showResults && results.length === 0 ? (
              <div className="py-12 text-center text-zinc-400">
                <p className="text-xs uppercase tracking-widest font-light">No matching products found for &quot;{deferredTerm.trim()}&quot;{deptLabel ? ` in ${deptLabel}` : ''}</p>
                <p className="text-[11px] font-light mt-1">Try keywords like &quot;headphones&quot;, &quot;espresso&quot;, &quot;dumbbells&quot;, &quot;dryer&quot;</p>
              </div>
            ) : showResults ? (
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-light mb-1">
                  {hasQuery ? 'Showing' : `Popular in ${deptLabel}`} {Math.min(results.length, MAX_LIVE_RESULTS)} of {results.length} {results.length === 1 ? 'Product' : 'Products'}
                </p>
                {results.slice(0, MAX_LIVE_RESULTS).map((product) => (
                  <div
                    key={product._id}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      viewProduct(product);
                      close();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        viewProduct(product);
                        close();
                      }
                    }}
                    className="flex items-center gap-4 py-3 group cursor-pointer hover:bg-zinc-50 px-2 transition-colors"
                  >
                    <div className="w-14 h-14 bg-zinc-100 overflow-hidden flex-shrink-0 border border-zinc-200">
                      <img src={product.coverImage} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs uppercase tracking-wider font-light text-zinc-900 truncate group-hover:text-black">{product.title}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-zinc-400 mt-0.5">
                        <span className="uppercase text-zinc-700 font-normal">{labelOf(product)}</span>
                        <span>·</span>
                        <span className="capitalize truncate">{product.subCategory}</span>
                        {product.rating && (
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
                    <div className="text-right flex-shrink-0 flex items-center gap-3">
                      <span className="text-xs font-normal text-zinc-900 tabular-nums">৳ {product.price.toLocaleString()}</span>
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => submit()}
                  className="w-full mt-2 py-3 border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white text-[10px] uppercase tracking-[0.25em] font-light transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>View all {results.length} {results.length === 1 ? 'result' : 'results'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="py-8 text-center text-zinc-400">
                <p className="text-xs font-light tracking-wide">Type any keyword to search across all departments.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;