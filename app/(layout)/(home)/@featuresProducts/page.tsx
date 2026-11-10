'use client';
import React, { Suspense } from 'react';
import ProductCard from '@/components/ProductCard';
import { DepartmentType } from '@/types';
import { PRODUCTS } from '@/data/products';
import { DEPARTMENTS } from '@/data/storeContent';
import { useDepartment, useSetDepartment } from '@/utils/Useshop';
import { filterByDepartment } from '@/data/productServices';
 

const TABS: { id: DepartmentType; label: string }[] = [
    { id: 'all', label: 'All Products' },
    ...DEPARTMENTS.map((d) => ({ id: d.key as DepartmentType, label: d.label })),
];

const FeaturedProductsInner: React.FC = () => {
    const selectedDepartment = useDepartment();
    const setDepartment = useSetDepartment();
    const filtered = filterByDepartment(PRODUCTS, selectedDepartment);
    const activeLabel = TABS.find((t) => t.id === selectedDepartment)?.label ?? '';

    return (
        <section id="catalog-section" className="py-14 sm:py-20 bg-white">
            <div className="w-[94%] sm:w-[92%] mx-auto">
                <div className="text-center mb-8 sm:mb-12">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400 font-light mb-2">Marketplace Selection</p>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-zinc-900">
                        {selectedDepartment === 'all' ? 'Featured Products & Top Sellers' : `${activeLabel} Department`}
                    </h2>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-8 h-px bg-zinc-200" /><div className="w-2 h-px bg-zinc-400" /><div className="w-8 h-px bg-zinc-200" />
                    </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap mb-10 sm:mb-12">
                    {TABS.map((tab) => (
                        <button key={tab.id} onClick={() => setDepartment(tab.id)}
                            className={`px-3.5 sm:px-4 py-2 text-[10px] sm:text-xs uppercase tracking-[0.18em] font-light transition-all cursor-pointer ${selectedDepartment === tab.id ? 'bg-zinc-900 text-white font-normal' : 'text-zinc-600 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200'
                                }`}>
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {filtered.map((product) => <ProductCard key={product._id} data={product} />)}
                </div>

                {filtered.length === 0 && (
                    <div className="py-20 text-center text-zinc-400">
                        <p className="text-xs uppercase tracking-widest font-light">No products found in this department.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export const FeaturedProducts: React.FC = () => (
    <Suspense fallback={null}>
        <FeaturedProductsInner />
    </Suspense>
);

export default FeaturedProducts;