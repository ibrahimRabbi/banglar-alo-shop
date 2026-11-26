
'use client';

import React, { useRef } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
} from 'lucide-react';

import { useSetDepartment } from '@/utils/Useshop';
import { useGetAllcategoryQuery } from '@/redux/features/categories/catregoryApi';

type Demography = 'mens' | 'womens' | 'kids' | 'general';

 

interface CategoryApiResponse {
    success: boolean;
    status: number;
    message: string;
    data: CategoryItem[];
}

interface CategoryItem {
    _id: string;
    demography: 'mens' | 'womens' | 'kids' | 'general';
    category: string;
    label: string;
    image: string;
    data: Record<string, string[]>;
}

const CategoryShowcase: React.FC = () => {
    const carouselRef = useRef<HTMLDivElement>(null);

    const onSelect = useSetDepartment();

    const { data, isLoading, isError } = useGetAllcategoryQuery({});

    // API categories only
    const categories: CategoryItem[] =
        (data as CategoryApiResponse | undefined)?.data ?? [];

    // Carousel navigation
    const scrollCarousel = (direction: 'left' | 'right') => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        carousel.scrollBy({
            left: direction === 'right' ? 350 : -350,
            behavior: 'smooth',
        });
    };

    // Category selection
    const handleCategoryClick = (category: CategoryItem) => {
        // Pass the complete API category, including demography.
        onSelect(category);
    };

    return (
        <section className="py-14 sm:py-20 bg-white border-b border-zinc-200">
            <div className="w-[94%] sm:w-[92%] mx-auto">

                {/* Header */}
                <div className="mb-8 sm:mb-12">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400 font-light mb-1.5">
                        Traditional Multi-Department Store
                    </p>

                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-zinc-900">
                        Explore By Category
                    </h2>

                    <p className="text-xs font-light text-zinc-500 tracking-wide mt-2">
                        Explore our collection across multiple departments.
                    </p>
                </div>

                {/* Loading Skeleton */}
                {isLoading && (
                    <div className="flex gap-3 sm:gap-4 overflow-hidden">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex-none w-[42%] sm:w-[25%] lg:w-[16%] aspect-[4/5] bg-zinc-100 animate-pulse"
                            />
                        ))}
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="py-12 text-center">
                        <p className="text-sm text-zinc-500">
                            Unable to load categories. Please try again later.
                        </p>
                    </div>
                )}

                {/* Category Carousel */}
                {!isLoading && !isError && categories.length > 0 && (
                    <div className="relative">

                        {/* Left Navigation */}
                        <button
                            type="button"
                            onClick={() => scrollCarousel('left')}
                            aria-label="Previous categories"
                            className="absolute -left-6 top-1/2 -translate-y-1/2 z-20
                            w-9 h-9 sm:w-11 sm:h-11 rounded-full
                            bg-slate-200 text-zinc-900 shadow-lg
                            flex items-center justify-center
                            hover:bg-zinc-900 hover:text-white
                            transition-all duration-300"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        {/* Right Navigation */}
                        <button
                            type="button"
                            onClick={() => scrollCarousel('right')}
                            aria-label="Next categories"
                            className="absolute -right-6 top-1/2 -translate-y-1/2 z-20
                            w-9 h-9 sm:w-11 sm:h-11 rounded-full
                            bg-slate-200 text-zinc-900 shadow-lg
                            flex items-center justify-center
                            hover:bg-zinc-900 hover:text-white
                            transition-all duration-300"
                        >
                            <ArrowRight size={18} />
                        </button>

                        {/* Carousel Track */}
                        <div
                            ref={carouselRef}
                            className="category-carousel flex gap-3 sm:gap-4
                            overflow-x-auto overflow-y-hidden
                            scroll-smooth snap-x snap-mandatory"
                        >
                            {categories.map((category) => {
                                const subcategoryCount = Object.keys(
                                    category.data ?? {}
                                ).length;

                                const hasImage =
                                    category.image &&
                                    category.image !== 'image_url_here';

                                return (
                                    <button
                                        type="button"
                                        key={category._id}
                                        onClick={() => handleCategoryClick(category)}
                                        className="group/card relative flex-none
                                        w-[42%] sm:w-[25%] lg:w-[16%]
                                        snap-start overflow-hidden
                                        bg-zinc-100 border border-zinc-200
                                        hover:border-zinc-900
                                        transition-all duration-300 text-left"
                                    >
                                        {/* Image */}
                                        <div className="aspect-[4/5] w-full overflow-hidden relative">
                                            {hasImage ? (
                                                <img
                                                    src={category.image}
                                                    alt={category.label}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover
                                                    group-hover/card:scale-105
                                                    transition-transform duration-700 ease-out"
                                                    referrerPolicy="no-referrer"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-zinc-200 to-zinc-400" />
                                            )}

                                            {/* Image Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                                        </div>

                                        {/* Category Information */}
                                        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-white flex items-end justify-between">
                                            <div>
                                                <span className="text-[8px] uppercase tracking-[0.2em] text-zinc-300 font-light block">
                                                    {subcategoryCount} subcategories
                                                </span>

                                                <h3 className="text-[11px] font-light uppercase tracking-wider text-white mt-0.5 leading-tight">
                                                    {category.label}
                                                </h3>

                                                <span className="text-[8px] uppercase tracking-widest text-zinc-300 mt-1 block">
                                                    {category.demography}
                                                </span>
                                            </div>

                                            {/* Card Arrow */}
                                            <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center shrink-0 group-hover/card:bg-white group-hover/card:text-zinc-900 transition-colors">
                                                <ArrowUpRight className="w-3 h-3" />
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && !isError && categories.length === 0 && (
                    <div className="py-12 text-center">
                        <p className="text-sm text-zinc-500">
                            No categories available right now.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CategoryShowcase;
