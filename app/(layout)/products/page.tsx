'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '@/data/products';
import { DEMOGRAPHY_LABEL, PRODUCTS_ROUTE, productsHref } from '@/data/storeContent';
import ProductCard from '@/components/ProductCard';
import CategorySidebar from '@/components/Categorysidebar';
import type { ListingTag, Product } from '@/types';

 

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
];

interface Query {
    demography: string | null;
    category: string | null;
    subCategory: string | null;
    type: string | null;
    filter: string | null;  
}

// Reads from products.ts today. When you move to an API, only this function changes.
const queryProducts = (q: Query, sort: SortKey): Product[] => {
    const list = PRODUCTS.filter(
        (p) =>
            p.isActive !== false &&
            (!q.demography || p.demography === q.demography) &&
            (!q.category || p.category === q.category) &&
            (!q.subCategory || p.subCategory === q.subCategory) &&
            (!q.type || p.type === q.type) &&
            (!q.filter || p.listing.includes(q.filter as ListingTag))
    );

    switch (sort) {
        case 'price-asc':
            return [...list].sort((a, b) => a.price - b.price);
        case 'price-desc':
            return [...list].sort((a, b) => b.price - a.price);
        case 'rating':
            return [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        case 'newest':
            return [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        default:
            return list;
    }
};

 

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
 

const PageContent = () => {
    const sp = useSearchParams();

    const demography = sp?.get('demography') ?? null;
    const category = sp?.get('category') ?? null;
    const subCategory = sp?.get('subCategory') ?? null;
    const type = sp?.get('type') ?? null;
    const filter = sp?.get('filter') ?? null;

    const [drawerOpen, setDrawerOpen] = useState(false);
    const [sort, setSort] = useState<SortKey>('featured');

    const products = useMemo(
        () => queryProducts({ demography, category, subCategory, type, filter }, sort),
        [demography, category, subCategory, type, filter, sort]
    );

    // Breadcrumb: each step links to the level above it
    const crumbs = useMemo(() => {
        const list: { label: string; href: string }[] = [{ label: 'All', href: PRODUCTS_ROUTE }];
        if (demography && demography !== 'general') {
            list.push({ label: DEMOGRAPHY_LABEL[demography] ?? demography, href: productsHref({ demography }) });
        }
        if (category) list.push({ label: category, href: productsHref({ demography: demography ?? undefined, category }) });
        if (subCategory)
            list.push({ label: subCategory, href: productsHref({ demography: demography ?? undefined, category: category ?? undefined, subCategory }) });
        if (type)
            list.push({
                label: type,
                href: productsHref({ demography: demography ?? undefined, category: category ?? undefined, subCategory: subCategory ?? undefined, type }),
            });
        return list;
    }, [demography, category, subCategory, type]);

    const title = type ?? subCategory ?? category ?? (demography ? DEMOGRAPHY_LABEL[demography] : null) ?? 'All Products';
    const hasSelection = !!(demography || category || subCategory || type || filter);

    return (
        <section
            className="min-h-screen mt-20 sm:mt-24 md:mt-32 lg:mt-36 mb-16
        w-[95%] sm:w-[95%] md:w-[95%] lg:w-[90%] xl:w-[80%] mx-auto"
        >
           
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 gap-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">{products.length} items</p>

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
                {/* LEFT: category tree from categories.ts */}
                <aside className="hidden lg:block lg:w-[25%] xl:w-[25%] sticky top-36 p-6 border border-zinc-100">
                    <CategorySidebar />
                </aside>

                {/* RIGHT: products */}
                <div
                    className="w-full lg:w-[72%] xl:w-[75%]
                                grid grid-cols-2 lg:grid-cols-3
                                gap-x-3 gap-y-7
                                sm:gap-x-4 sm:gap-y-9
                                md:gap-x-5 md:gap-y-10
                                lg:gap-8"
                >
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