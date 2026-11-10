import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DepartmentType } from '../types';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, viewProduct } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<DepartmentType>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setSearchTerm('');
      setSelectedDept('all');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const results = products.filter((p) => {
    const matchesDept = selectedDept === 'all' || p.department === selectedDept;
    if (!searchTerm.trim()) return matchesDept;

    const term = searchTerm.toLowerCase();
    const matchesText =
      p.title.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.subCategory.toLowerCase().includes(term) ||
      p.department.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term);

    return matchesDept && matchesText;
  });

  const suggestedKeywords = [
    'Wireless Headphones',
    'Espresso Machine',
    'Smart Dumbbells',
    'Facial Serum',
    'Ionic Hair Dryer',
    'Wool Coat',
    'Boxy Hoodie',
    'Blazer',
  ];

  return (
    <div className="fixed inset-0 z-[150] overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={() => setIsSearchOpen(false)}
      />

      {/* Modal Container */}
      <div className="relative min-h-screen flex items-start justify-center pt-16 sm:pt-24 px-4 pb-12">
        <div className="relative bg-white w-full max-w-2xl shadow-2xl border border-zinc-300 p-6 sm:p-8 z-10">
          {/* Header Input with Amazon-style Department Selector */}
          <div className="relative border-b-2 border-zinc-900 pb-3 flex items-center gap-2">
            <Search className="w-5 h-5 text-zinc-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="SEARCH AMAZON / DARAZ CATALOG: ELECTRONICS, HOUSEHOLD, SPORTS..."
              className="w-full text-xs sm:text-sm uppercase tracking-wider font-light text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-zinc-400 hover:text-zinc-900 text-xs uppercase tracking-wider px-1 cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer shrink-0"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Department Filter Chips */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 mr-1 font-light">In Dept:</span>
            {(['all', 'electronics', 'household', 'sports', 'womancare', 'haircare', 'menswear', 'womenswear'] as DepartmentType[]).map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`text-[9px] uppercase tracking-wider px-2 py-0.5 transition-colors cursor-pointer ${
                  selectedDept === dept
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Suggested Quick Keywords */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 mr-1 font-light">Trending:</span>
            {suggestedKeywords.map((kw) => (
              <button
                key={kw}
                onClick={() => setSearchTerm(kw)}
                className="text-[10px] uppercase tracking-wider text-zinc-600 bg-zinc-50 hover:bg-zinc-200 border border-zinc-200 px-2.5 py-0.5 font-light transition-colors cursor-pointer"
              >
                {kw}
              </button>
            ))}
          </div>

          {/* Results Area */}
          <div className="mt-6 max-h-[58vh] overflow-y-auto divide-y divide-zinc-100 pr-1">
            {searchTerm.trim() && results.length === 0 ? (
              <div className="py-12 text-center text-zinc-400">
                <p className="text-xs uppercase tracking-widest font-light">
                  No matching products found for &quot;{searchTerm}&quot;
                </p>
                <p className="text-[11px] font-light mt-1">Try keywords like &quot;headphones&quot;, &quot;espresso&quot;, &quot;dumbbells&quot;, &quot;dryer&quot;</p>
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-light mb-1">
                  Showing {results.length} Products
                </p>
                {results.map((product) => (
                  <div
                    key={product._id}
                    onClick={() => {
                      viewProduct(product._id);
                      setIsSearchOpen(false);
                    }}
                    className="flex items-center gap-4 py-3 group cursor-pointer hover:bg-zinc-50 px-2 transition-colors"
                  >
                    <div className="w-14 h-14 bg-zinc-100 overflow-hidden flex-shrink-0 border border-zinc-200">
                      <img
                        src={product.coverImage}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs uppercase tracking-wider font-light text-zinc-900 truncate group-hover:text-black">
                        {product.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-zinc-400 mt-0.5">
                        <span className="uppercase text-zinc-700 font-normal">{product.department}</span>
                        <span>·</span>
                        <span>{product.category}</span>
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
                      <span className="text-xs font-normal text-zinc-900 tabular-nums">
                        ৳ {product.price.toLocaleString()}
                      </span>
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-zinc-400">
                <p className="text-xs font-light tracking-wide">
                  Type any keyword to search across all traditional departments.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
