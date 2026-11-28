'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS_ROUTE } from '@/data/storeContent';
import ProductCard from '@/components/ProductCard';
import CategorySidebar from '@/components/Categorysidebar';
import { useGetAllProductQuery } from '@/redux/features/products/productApi';
import type { Product } from '@/types';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
];

 
const SORT_PARAM: Record<SortKey, string | undefined> = {
    featured: undefined,
    newest: '-createdAt',
    'price-asc': 'price',
    'price-desc': '-price',
    rating: '-rating',
};

const LIMIT = 12;  

/* ── Loading skeleton ── */
const ProductSkeleton = () => (
    <div className="animate-pulse">
        <div className="aspect-[3/4] bg-zinc-100" />
        <div className="h-3 bg-zinc-100 mt-3 w-3/4" />
        <div className="h-3 bg-zinc-100 mt-2 w-1/3" />
    </div>
);

/* ── Empty state ── */
const NoData = ({ category, subCategory }: { category: string | null; subCategory: string | null }) => (
    <motion.div
        className="col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-20 gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
    >
        <div className="relative w-24 h-24 sm:w-28 sm:h-28">
            <motion.div
                className="absolute inset-0 rounded-full bg-zinc-50 border border-zinc-100"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-zinc-300"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                </motion.svg>
            </div>
        </div>
        <div className="flex flex-col items-center gap-2 text-center px-4">
            <h3 className="text-base sm:text-lg font-light uppercase tracking-[0.2em] text-zinc-700">No Products Found</h3>
            <p className="text-xs sm:text-sm font-light text-zinc-400 tracking-wide max-w-xs">
                {category && subCategory
                    ? `No items in "${subCategory}" under "${category}" right now.`
                    : category
                        ? `No items in "${category}" right now.`
                        : 'No products match your selection.'}
            </p>
            <Link href={PRODUCTS_ROUTE} className="mt-2 text-[11px] uppercase tracking-widest text-zinc-700 underline hover:text-zinc-950">
                Clear filters
            </Link>
        </div>
    </motion.div>
);

/* ── Error state ── */
const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
    <div className="col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-20 gap-3 text-center">
        <h3 className="text-base font-light uppercase tracking-[0.2em] text-zinc-700">Something went wrong</h3>
        <p className="text-xs font-light text-zinc-400 tracking-wide">We couldn&apos;t load the products. Please try again.</p>
        <button
            onClick={onRetry}
            className="mt-2 px-5 py-2 border border-zinc-300 text-[11px] uppercase tracking-widest text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-colors rounded-sm"
        >
            Retry
        </button>
    </div>
);

/* ── Pagination ── */
const Pagination = ({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) => {
    if (totalPages <= 1) return null;

    let start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + 4);
    start = Math.max(1, end - 4);
    const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

    const btn =
        'min-w-9 h-9 px-3 border text-[11px] uppercase tracking-widest rounded-sm transition-colors disabled:opacity-30 disabled:cursor-not-allowed';

    return (
        <nav className="col-span-2 lg:col-span-3 flex items-center justify-center gap-1.5 mt-4" aria-label="Pagination">
            <button className={`${btn} border-zinc-200 text-zinc-600 hover:bg-zinc-50`} disabled={page === 1} onClick={() => onChange(page - 1)}>
                Prev
            </button>
            {pages.map((p) => (
                <button
                    key={p}
                    onClick={() => onChange(p)}
                    aria-current={p === page ? 'page' : undefined}
                    className={`${btn} ${p === page ? 'bg-zinc-900 text-white border-zinc-900' : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50'}`}
                >
                    {p}
                </button>
            ))}
            <button className={`${btn} border-zinc-200 text-zinc-600 hover:bg-zinc-50`} disabled={page === totalPages} onClick={() => onChange(page + 1)}>
                Next
            </button>
        </nav>
    );
};

const PageContent = () => {
    const sp = useSearchParams();

    const demography = sp?.get('demography') ?? null;
    const category = sp?.get('category') ?? null;
    const subCategory = sp?.get('subCategory') ?? null;
    const type = sp?.get('type') ?? null;
    const filter = sp?.get('filter') ?? null;

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [sort, setSort] = useState<SortKey>('featured');

    // Page resets to 1 automatically whenever any filter or the sort changes
    // (page is stored together with the filters it belongs to, so there is no extra wrong request).
    const filterKey = [demography, category, subCategory, type, filter, sort].join('|');
    const [pageState, setPageState] = useState({ key: filterKey, page: 1 });
    const page = pageState.key === filterKey ? pageState.page : 1;
    const goToPage = (p: number) => {
        setPageState({ key: filterKey, page: p });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Only send the params that actually have a value
    const params = useMemo(() => {
        const p: Record<string, string | number> = { page, limit: LIMIT };
        if (demography) p.demography = demography;
        if (category) p.category = category;
        if (subCategory) p.subCategory = subCategory;
        if (type) p.type = type;
        if (filter) p.filter = filter;
        const s = SORT_PARAM[sort];
        if (s) p.sort = s;
        return p;
    }, [page, demography, category, subCategory, type, filter, sort]);

    const { data, isLoading, isFetching, isError, refetch } = useGetAllProductQuery(params);

    const products: Product[] = data?.data ?? [];
    const total: number = data?.meta?.totalDocument ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / LIMIT));

    const hasSelection = !!(demography || category || subCategory || type || filter);

    return (
        <section
            className="min-h-screen mt-32 lg:mt-36 mb-16
        w-[95%] sm:w-[95%] md:w-[95%] lg:w-[90%] xl:w-[80%] mx-auto">

            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 gap-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    {isLoading ? '—' : total} items
                </p>

                <div className="flex items-center gap-2">
                    <label className="sr-only" htmlFor="sort">
                        Sort products
                    </label>
                    <select
                        id="sort"
                        value={sort}
                        onChange={(e) => setSort(e.target.value as SortKey)}
                        className="border border-zinc-200 bg-white px-3 py-2 text-[11px] uppercase tracking-widest text-zinc-600 rounded-sm focus:outline-none focus:border-zinc-900"
                    >
                        {SORT_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={() => setDrawerOpen(true)}
                        className="lg:hidden flex items-center gap-2 px-4 py-2 border border-zinc-200
                               text-[11px] uppercase tracking-widest text-zinc-600
                               hover:bg-zinc-50 active:bg-zinc-100 transition-colors rounded-sm"
                    >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        Filters
                        {hasSelection && <span className="w-1.5 h-1.5 rounded-full bg-zinc-800 ml-0.5" />}
                    </button>
                </div>
            </div>

            <div className="flex justify-between items-start gap-6 lg:gap-8">
                {/* LEFT: category tree */}
                <aside className="hidden lg:block lg:w-[25%] xl:w-[25%] sticky top-36 p-6 border border-zinc-100">
                    <CategorySidebar />
                </aside>

                {/* RIGHT: products */}
                <div
                    className={`w-full lg:w-[72%] xl:w-[75%]
                                grid grid-cols-2 lg:grid-cols-3
                                gap-x-3 gap-y-7
                                sm:gap-x-4 sm:gap-y-9
                                md:gap-x-5 md:gap-y-10
                                lg:gap-8 transition-opacity duration-200
                                ${isFetching && !isLoading ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}
                >
                    {isLoading ? (
                        Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)
                    ) : isError ? (
                        <ErrorState onRetry={refetch} />
                    ) : (
                        <AnimatePresence mode="wait">
                            {products.length === 0 ? (
                                <NoData key="nodata" category={category} subCategory={subCategory} />
                            ) : (
                                products.map((value, i) => (
                                    <motion.div
                                        key={value._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.06, duration: 0.4 }}
                                    >
                                        <ProductCard data={value} compactHeight />
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    )}

                    {!isLoading && !isError && products.length > 0 && (
                        <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
                    )}
                </div>
            </div>

            {/* Mobile filter drawer */}
            <AnimatePresence>
                {drawerOpen && (
                    <>
                        <motion.div
                            key="backdrop"
                            className="fixed inset-0 bg-black/40 z-[130] lg:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setDrawerOpen(false)}
                        />
                        <motion.div
                            key="drawer"
                            className="fixed top-0 left-0 h-full w-[84vw] max-w-sm bg-white z-[140] shadow-2xl lg:hidden overflow-y-auto"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                        >
                            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 bg-zinc-50">
                                <span className="text-xs uppercase tracking-[0.25em] text-zinc-900">Filters</span>
                                <button onClick={() => setDrawerOpen(false)} className="p-1.5 text-zinc-400 hover:text-zinc-900" aria-label="Close filters">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="p-5">
                                <CategorySidebar onNavigate={() => setDrawerOpen(false)} />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
};

const Page = () => (
    <Suspense fallback={<div className="min-h-screen mt-40 text-center text-xs uppercase tracking-widest text-zinc-400">Loading...</div>}>
        <PageContent />
    </Suspense>
);

export default Page;