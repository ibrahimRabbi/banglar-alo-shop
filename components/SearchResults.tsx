'use client';
import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Search, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import type { DepartmentType } from '@/types';
import { DEPARTMENTS } from '@/data/storeContent';
import { SEARCH_SUGGESTIONS, SORT_OPTIONS, countByDepartment, parseDepartmentParam, parseSortParam, searchCatalog, searchHref, type SortKey } from '@/utils/search';

const SearchResultsInner: React.FC = () => {
    const router = useRouter();
    const params = useSearchParams();
    const q = (params?.get('q') ?? '').trim();
    const dept = parseDepartmentParam(params?.get('dept'));
    const sort = parseSortParam(params?.get('sort'));

    const [input, setInput] = useState(q);
    useEffect(() => setInput(q), [q]);

    const results = useMemo(() => searchCatalog(q, { department: dept, sort }), [q, dept, sort]);
    const counts = useMemo(() => countByDepartment(q), [q]);
    const deptLabel = DEPARTMENTS.find((d) => d.key === dept)?.label;

    const go = (nextQ: string, nextDept: DepartmentType, nextSort: SortKey) => router.push(searchHref(nextQ, nextDept, nextSort));

    const chips: { key: DepartmentType; label: string }[] = [{ key: 'all', label: 'All' }, ...DEPARTMENTS.map((d) => ({ key: d.key as DepartmentType, label: d.label }))];

    return (
        <section className="min-h-screen pt-40 lg:pt-44 pb-20 bg-white">
            <div className="w-[94%] sm:w-[92%] mx-auto">
                

                {/* Header */}
                <div className="text-center mb-8 sm:mb-10">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400 font-light mb-2">Search</p>
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-zinc-900">
                        {q ? <>Results for &ldquo;{q}&rdquo;</> : deptLabel ? deptLabel : 'All Products'}
                    </h1>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-8 h-px bg-zinc-200" />
                        <div className="w-2 h-px bg-zinc-400" />
                        <div className="w-8 h-px bg-zinc-200" />
                    </div>
                    <p className="text-xs font-light text-zinc-500 tracking-wide mt-4">
                        {results.length} {results.length === 1 ? 'product' : 'products'} found{q && deptLabel ? ` in ${deptLabel}` : ''}
                    </p>
                </div>

                {/* Search box */}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        go(input.trim(), dept, sort);
                    }}
                    className="max-w-2xl mx-auto flex items-center border border-zinc-300 focus-within:border-zinc-900 transition-colors mb-6"
                >
                    <Search className="w-4 h-4 text-zinc-400 ml-3.5 shrink-0" />
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="SEARCH PRODUCTS, BRANDS, CATEGORIES..."
                        aria-label="Search products"
                        className="flex-1 px-3 py-3 text-xs uppercase tracking-wider font-light text-zinc-900 placeholder:text-zinc-400 focus:outline-none bg-transparent"
                    />
                    {input && (
                        <button type="button" onClick={() => setInput('')} className="px-2 text-zinc-400 hover:text-zinc-900 cursor-pointer" aria-label="Clear">
                            <X className="w-4 h-4" />
                        </button>
                    )}
                    <button type="submit" className="bg-zinc-900 text-white text-[10px] uppercase tracking-[0.25em] font-light px-5 py-3.5 hover:bg-zinc-700 transition-colors cursor-pointer">
                        Search
                    </button>
                </form>

                {/* Department chips + sort */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-y border-zinc-100 py-4 mb-8 sm:mb-10">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                        {chips.map((c) => {
                            const count = counts[c.key] ?? 0;
                            const active = dept === c.key;
                            return (
                                <button
                                    key={c.key}
                                    onClick={() => go(q, c.key, sort)}
                                    className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-light border transition-colors cursor-pointer ${active ? 'border-zinc-900 bg-zinc-900 text-white' : count === 0 ? 'border-zinc-100 text-zinc-300' : 'border-zinc-200 text-zinc-600 hover:border-zinc-500 hover:text-zinc-900'
                                        }`}
                                >
                                    {c.label} <span className={active ? 'text-zinc-300' : 'text-zinc-300'}>({count})</span>
                                </button>
                            );
                        })}
                    </div>

                    <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-light text-zinc-500 shrink-0">
                        <span>Sort</span>
                        <select
                            value={sort}
                            onChange={(e) => go(q, dept, e.target.value as SortKey)}
                            className="border border-zinc-200 bg-white px-2.5 py-2 text-[11px] tracking-wide normal-case text-zinc-700 focus:outline-none focus:border-zinc-900 cursor-pointer"
                        >
                            {SORT_OPTIONS.map((o:any) => (
                                <option key={o.id} value={o.id}>
                                    {o.label}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                {/* Results */}
                {results.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {results.map((product:any) => (
                            <ProductCard key={product._id} data={product} />
                        ))}
                    </div>
                ) : (
                    <div className="py-16 sm:py-20 flex flex-col items-center text-center">
                        <Search className="w-12 h-12 stroke-[1] mb-4 text-zinc-300" />
                        <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-1">
                            No products found{q ? <> for &ldquo;{q}&rdquo;</> : ''}
                            {deptLabel ? ` in ${deptLabel}` : ''}
                        </p>
                        <p className="text-[11px] font-light text-zinc-400 max-w-sm mb-6">Check the spelling, try fewer words, or pick one of these popular searches.</p>
                        <div className="flex items-center justify-center gap-1.5 flex-wrap mb-8 max-w-xl">
                            {SEARCH_SUGGESTIONS.map((kw:any) => (
                                <Link key={kw} href={searchHref(kw)} className="text-[10px] uppercase tracking-wider text-zinc-600 bg-zinc-50 hover:bg-zinc-200 border border-zinc-200 px-2.5 py-1 font-light transition-colors">
                                    {kw}
                                </Link>
                            ))}
                        </div>
                        {(q || dept !== 'all') && (
                            <button onClick={() => go('', 'all', 'relevance')} className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors cursor-pointer">
                                Clear search
                            </button>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

// useSearchParams-er jonno Suspense (build error eriye chole)
export const SearchResults: React.FC = () => (
    <Suspense fallback={null}>
        <SearchResultsInner />
    </Suspense>
);

export default SearchResults;