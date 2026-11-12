'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { getCategoryDoc, type CategoryDemography } from '@/data/categories';
import { PRODUCTS } from '@/data/products';
import { DEMOGRAPHY_LABEL, PRODUCTS_ROUTE, productsHref } from '@/data/storeContent';

interface CategorySidebarProps {
    /** called after any link is clicked (used by the mobile drawer to close itself) */
    onNavigate?: () => void;
}

const DEMOGRAPHY_ORDER: CategoryDemography[] = ['womens', 'mens', 'kids', 'general'];

interface CountFilter {
    demography?: string;
    category?: string;
    subCategory?: string;
    type?: string;
}

/** Live product count for a taxonomy node */
const countProducts = (f: CountFilter) =>
    PRODUCTS.filter(
        (p) =>
            p.isActive !== false &&
            (!f.demography || p.demography === f.demography) &&
            (!f.category || p.category === f.category) &&
            (!f.subCategory || p.subCategory === f.subCategory) &&
            (!f.type || p.type === f.type)
    ).length;

const Count: React.FC<{ n: number }> = ({ n }) => (
    <span className={`text-[10px] tabular-nums ${n === 0 ? 'text-zinc-300' : 'text-zinc-400'}`}>{n}</span>
);

/**
 * Drill-down navigation driven by the URL:
 *   1. demography  (Women's | Men's | Kids & Baby | General)
 *   2. category    (e.g. General -> grocery, electronics, household ...)
 *   3. sub-category + type  (e.g. General -> grocery -> "cooking oil & ghee" -> "olive oil")
 * Once a category is selected, ONLY that category's sub-categories are shown.
 */
export const CategorySidebar: React.FC<CategorySidebarProps> = ({ onNavigate }) => {
    const sp = useSearchParams();
    const rawDemography = sp?.get('demography') ?? null;
    const qDemography = DEMOGRAPHY_ORDER.find((d) => d === rawDemography) ?? null;
    const qCategory = sp?.get('category') ?? null;
    const qSub = sp?.get('subCategory') ?? null;
    const qType = sp?.get('type') ?? null;

    const categories = qDemography ? getCategoryDoc(qDemography)?.categories ?? {} : {};
    const subs = qDemography && qCategory ? categories[qCategory] : undefined; // sub-category -> types[]

    const row = 'flex items-center justify-between gap-2 transition-colors';

    return (
        <nav aria-label="Product categories" className="w-full">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-200">
                <h2 className="text-[11px] uppercase tracking-[0.25em] font-medium text-zinc-900">Categories</h2>
                <Link
                    href={PRODUCTS_ROUTE}
                    onClick={onNavigate}
                    className="text-[10px] uppercase tracking-widest text-zinc-500 underline hover:text-zinc-900"
                >
                    All products
                </Link>
            </div>

            {/* Step 1: demography */}
            <div className="grid grid-cols-2 gap-1.5 mb-5">
                {DEMOGRAPHY_ORDER.map((d) => {
                    const active = qDemography === d;
                    return (
                        <Link
                            key={d}
                            href={productsHref({ demography: d })}
                            onClick={onNavigate}
                            className={`text-center py-2 px-2 text-[10px] uppercase tracking-[0.15em] border transition-colors ${active
                                    ? 'bg-zinc-900 text-white border-zinc-900'
                                    : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-900 hover:text-zinc-900'
                                }`}
                        >
                            {DEMOGRAPHY_LABEL[d]}
                        </Link>
                    );
                })}
            </div>

            {/* Nothing selected yet */}
            {!qDemography && (
                <p className="text-xs font-light text-zinc-400 leading-relaxed">Choose a department above to browse its categories.</p>
            )}

            {/* Step 2: categories of the selected demography */}
            {qDemography && !subs && (
                <ul className="divide-y divide-zinc-100">
                    {Object.keys(categories).map((category) => (
                        <li key={category}>
                            <Link
                                href={productsHref({ demography: qDemography, category })}
                                onClick={onNavigate}
                                className={`${row} py-2.5 text-xs uppercase tracking-[0.12em] font-light text-zinc-700 hover:text-zinc-950`}
                            >
                                <span>{category}</span>
                                <span className="flex items-center gap-2">
                                    <Count n={countProducts({ demography: qDemography, category })} />
                                    <ChevronRight className="w-3 h-3 text-zinc-300" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            {/* Step 3: ONLY the sub-categories of the selected category */}
            {qDemography && qCategory && subs && (
                <div>
                    <Link
                        href={productsHref({ demography: qDemography })}
                        onClick={onNavigate}
                        className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-900 mb-3"
                    >
                        <ChevronLeft className="w-3 h-3" />
                        {DEMOGRAPHY_LABEL[qDemography]} categories
                    </Link>

                    <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-900 mb-2">{qCategory}</h3>

                    <ul className="space-y-0.5">
                        <li>
                            <Link
                                href={productsHref({ demography: qDemography, category: qCategory })}
                                onClick={onNavigate}
                                className={`${row} py-1.5 text-xs tracking-wide ${!qSub ? 'text-zinc-950 font-medium' : 'text-zinc-500 font-light hover:text-zinc-900'
                                    }`}
                            >
                                <span className="capitalize">All {qCategory}</span>
                                <Count n={countProducts({ demography: qDemography, category: qCategory })} />
                            </Link>
                        </li>

                        {Object.entries(subs).map(([sub, types]) => {
                            const subActive = qSub === sub;
                            return (
                                <li key={sub}>
                                    <Link
                                        href={productsHref({ demography: qDemography, category: qCategory, subCategory: sub })}
                                        onClick={onNavigate}
                                        className={`${row} py-1.5 text-xs capitalize tracking-wide ${subActive ? 'text-zinc-950 font-medium' : 'text-zinc-500 font-light hover:text-zinc-900'
                                            }`}
                                    >
                                        <span>{sub}</span>
                                        <Count n={countProducts({ demography: qDemography, category: qCategory, subCategory: sub })} />
                                    </Link>

                                    {/* types of the selected sub-category */}
                                    {subActive && (
                                        <ul className="mt-1 mb-2 ml-3 pl-3 border-l border-zinc-100 space-y-1">
                                            {types.map((t) => {
                                                const on = qType === t;
                                                return (
                                                    <li key={t}>
                                                        <Link
                                                            href={productsHref({
                                                                demography: qDemography,
                                                                category: qCategory,
                                                                subCategory: sub,
                                                                type: on ? undefined : t,
                                                            })}
                                                            onClick={onNavigate}
                                                            className={`flex items-center gap-2 text-[11px] capitalize tracking-wide ${on ? 'text-zinc-950' : 'text-zinc-500 hover:text-zinc-900'
                                                                }`}
                                                        >
                                                            <span
                                                                className={`w-3 h-3 border flex items-center justify-center shrink-0 ${on ? 'bg-zinc-900 border-zinc-900' : 'border-zinc-300'
                                                                    }`}
                                                            >
                                                                {on && <Check className="w-2.5 h-2.5 text-white" />}
                                                            </span>
                                                            <span className="flex-1">{t}</span>
                                                            <Count
                                                                n={countProducts({
                                                                    demography: qDemography,
                                                                    category: qCategory,
                                                                    subCategory: sub,
                                                                    type: t,
                                                                })}
                                                            />
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default CategorySidebar;