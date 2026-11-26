
'use client';

import React, { Suspense, useMemo, useState } from 'react';

import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types';

import { useGetFeaturesProductQuery } from '@/redux/features/products/productApi';

interface ApiProduct {
    _id: string;
    title: string;
    price: number;
    previous_price: number;
    category: string;
    coverImage: string;
    rating: number;
    reviewsCount: number;
    badge: string;
}

interface ProductApiResponse {
    success: boolean;
    status: number;
    message: string;
    data: ApiProduct[];
}

const FeaturedProductsInner: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const { data, isLoading, isError } = useGetFeaturesProductQuery({});
    const products: ApiProduct[] = (data as ProductApiResponse | undefined)?.data ?? [];
 
    // Generate category tabs dynamically from API products
    const categories = useMemo(() => {
        return Array.from(
            new Set(
                products
                    .map((product) => product.category)
                    .filter(Boolean)
            )
        );
    }, [products]);

    // Filter products by selected category
    const filteredProducts = useMemo(() => {
        if (selectedCategory === 'all') {
            return products;
        }

        return products.filter(
            (product) => product.category === selectedCategory
        );
    }, [products, selectedCategory]);

    const formatLabel = (value: string) =>
        value
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

    return (
        <section id="catalog-section" className="py-14 sm:py-20 bg-white">
            <div className="w-[94%] sm:w-[92%] mx-auto">

                {/* Section Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400 font-light mb-2">
                        Marketplace Selection
                    </p>

                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-zinc-900">
                        {selectedCategory === 'all'
                            ? 'Featured Products & Top Sellers'
                            : `${formatLabel(selectedCategory)} Collection`}
                    </h2>

                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-8 h-px bg-zinc-200" />
                        <div className="w-2 h-px bg-zinc-400" />
                        <div className="w-8 h-px bg-zinc-200" />
                    </div>
                </div>

                {/* Dynamic Category Tabs */}
                {!isLoading && !isError && products.length > 0 && (
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap mb-10 sm:mb-12">
                        <button
                            type="button"
                            onClick={() => setSelectedCategory('all')}
                            className={`px-3.5 sm:px-4 py-2 text-[10px] sm:text-xs uppercase tracking-[0.18em] font-light transition-all ${selectedCategory === 'all'
                                    ? 'bg-zinc-900 text-white font-normal'
                                    : 'text-zinc-600 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200'
                                }`}
                        >
                            All Products
                        </button>

                        {categories.map((category) => (
                            <button
                                type="button"
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-3.5 sm:px-4 py-2 text-[10px] sm:text-xs uppercase tracking-[0.18em] font-light transition-all ${selectedCategory === category
                                        ? 'bg-zinc-900 text-white font-normal'
                                        : 'text-zinc-600 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200'
                                    }`}
                            >
                                {formatLabel(category)}
                            </button>
                        ))}
                    </div>
                )}

                {/* Loading State */}
                {isLoading && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div
                                key={index}
                                className="aspect-[3/4] bg-zinc-100 animate-pulse"
                            />
                        ))}
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="py-20 text-center text-zinc-400">
                        <p className="text-xs uppercase tracking-widest font-light">
                            Unable to load products. Please try again later.
                        </p>
                    </div>
                )}

                {/* Products */}
                {!isLoading && !isError && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product._id}
                                data={product as unknown as Product}
                            />
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && !isError && filteredProducts.length === 0 && (
                    <div className="py-20 text-center text-zinc-400">
                        <p className="text-xs uppercase tracking-widest font-light">
                            No products found in this category.
                        </p>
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
