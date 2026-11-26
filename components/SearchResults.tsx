
'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';

import ProductCard from '@/components/ProductCard';
import { SEARCH_SUGGESTIONS } from '@/utils/search';
import { useSearchProductQuery } from '@/redux/features/products/productApi';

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

const LIMIT = 12;

const SearchResultsInner: React.FC = () => {
    const router = useRouter();
    const params = useSearchParams();
    const q = (params.get('q') ?? '').trim();
    const currentPage = Math.max(1, Number(params.get('page')) || 1);

    const [input, setInput] = useState(q);

    useEffect(() => {
        setInput(q);
    }, [q]);

     
    const {data: response, isLoading, isFetching, isError, refetch} = useSearchProductQuery(
        {
            search: q,
            page: currentPage,
            limit: LIMIT,
        },
        {
            skip: !q,
        }
    );

    const result = response as SearchResponse | undefined;

    const products = result?.data ?? [];
    console.log(products)
    const totalProducts = result?.meta?.totalDocument ?? 0;
    const totalPages = Math.ceil(totalProducts / LIMIT);

    const goToPage = (page: number) => {
        const searchParams = new URLSearchParams();

        searchParams.set('q', q);
        searchParams.set('page', String(page));

        router.push(`/search?${searchParams.toString()}`);
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const keyword = input.trim();

        if (!keyword) return;

        const searchParams = new URLSearchParams();

        searchParams.set('q', keyword);
        searchParams.set('page', '1');

        router.push(`/search?${searchParams.toString()}`);
    };

    const clearSearch = () => {
        setInput('');
        router.push('/search');
    };

    return (
        <section className="min-h-screen lg:pt-36 pt-28 pb-16 bg-white">
            <div className="w-[94%] sm:w-[92%] mx-auto">

                {/* Header */}
                <div className="text-center mb-8 sm:mb-10">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400 font-light mb-2">
                        Search
                    </p>

                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-zinc-900">
                        {q ? (
                            <>
                                Results for &ldquo;{q}&rdquo;
                            </>
                        ) : (
                            'Search Products'
                        )}
                    </h1>

                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-8 h-px bg-zinc-200" />
                        <div className="w-2 h-px bg-zinc-400" />
                        <div className="w-8 h-px bg-zinc-200" />
                    </div>

                    {q && (
                        <p className="text-xs font-light text-zinc-500 tracking-wide mt-4">
                            {isFetching
                                ? 'Searching products...'
                                : `${totalProducts} ${totalProducts === 1
                                    ? 'product'
                                    : 'products'
                                } found`}
                        </p>
                    )}
                </div>

                {/* Search Form */}
                <form
                    onSubmit={handleSearch}
                    className="max-w-2xl mx-auto flex items-center border border-zinc-300 focus-within:border-zinc-900 transition-colors mb-10"
                >
                    <Search className="w-4 h-4 text-zinc-400 ml-3.5 shrink-0" />

                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="SEARCH PRODUCTS, CATEGORIES..."
                        aria-label="Search products"
                        className="flex-1 min-w-0 px-3 py-3 text-xs uppercase tracking-wider font-light text-zinc-900 placeholder:text-zinc-400 focus:outline-none bg-transparent"
                    />

                    {input && (
                        <button
                            type="button"
                            onClick={() => setInput('')}
                            className="px-2 text-zinc-400 hover:text-zinc-900 cursor-pointer"
                            aria-label="Clear input"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="bg-zinc-900 text-white text-[10px] uppercase tracking-[0.25em] font-light px-5 py-3.5 hover:bg-zinc-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Search
                    </button>
                </form>

                {/* Initial State */}
                {!q && (
                    <div className="py-10 flex flex-col items-center text-center">
                        <Search className="w-12 h-12 stroke-[1] mb-4 text-zinc-300" />

                        <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-2">
                            What are you looking for?
                        </p>

                        <p className="text-[11px] font-light text-zinc-400 mb-6">
                            Search for products, categories, or materials.
                        </p>

                        <div className="flex items-center justify-center gap-1.5 flex-wrap max-w-xl">
                            {SEARCH_SUGGESTIONS.map((keyword: string) => (
                                <Link
                                    key={keyword}
                                    href={`/search?q=${encodeURIComponent(keyword)}&page=1`}
                                    className="text-[10px] uppercase tracking-wider text-zinc-600 bg-zinc-50 hover:bg-zinc-200 border border-zinc-200 px-2.5 py-1 font-light transition-colors"
                                >
                                    {keyword}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Loading State */}
                {q && (isLoading || isFetching) && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className="animate-pulse">
                                <div className="aspect-[3/4] bg-zinc-100" />
                                <div className="h-3 bg-zinc-100 mt-4 w-3/4" />
                                <div className="h-3 bg-zinc-100 mt-2 w-1/3" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {q && !isLoading && !isFetching && isError && (
                    <div className="py-16 flex flex-col items-center text-center">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-2">
                            Something went wrong
                        </p>

                        <p className="text-[11px] text-zinc-400 mb-6">
                            We couldn't retrieve your search results.
                        </p>

                        <button
                            onClick={() => refetch()}
                            className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 cursor-pointer"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Search Results */}
                {q &&
                    !isLoading &&
                    !isFetching &&
                    !isError &&
                    products.length > 0 && (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product._id}
                                        data={product}
                                    />
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-center gap-2 mt-12">

                                    <button
                                        onClick={() => goToPage(currentPage - 1)}
                                        disabled={currentPage <= 1}
                                        className="w-10 h-10 flex items-center justify-center border border-zinc-200 text-zinc-700 hover:border-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed"
                                        aria-label="Previous page"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                    </button>

                                    {Array.from(
                                        { length: totalPages },
                                        (_, index) => index + 1
                                    ).map((page) => (
                                        <button
                                            key={page}
                                            onClick={() => goToPage(page)}
                                            className={`w-10 h-10 text-xs border transition-colors ${currentPage === page
                                                ? 'bg-zinc-900 text-white border-zinc-900'
                                                : 'border-zinc-200 text-zinc-600 hover:border-zinc-900'
                                                }`}
                                        >
                                            {page}
                                        </button>
                                    ))}

                                    <button
                                        onClick={() => goToPage(currentPage + 1)}
                                        disabled={currentPage >= totalPages}
                                        className="w-10 h-10 flex items-center justify-center border border-zinc-200 text-zinc-700 hover:border-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed"
                                        aria-label="Next page"
                                    >
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            )}

                            <p className="text-center text-[10px] text-zinc-400 uppercase tracking-wider mt-4">
                                Page {currentPage} of {totalPages}
                            </p>
                        </>
                    )}

                {/* No Results */}
                {q &&
                    !isLoading &&
                    !isFetching &&
                    !isError &&
                    products.length === 0 && (
                        <div className="py-16 sm:py-20 flex flex-col items-center text-center">
                            <Search className="w-12 h-12 stroke-[1] mb-4 text-zinc-300" />

                            <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-1">
                                No products found for &ldquo;{q}&rdquo;
                            </p>

                            <p className="text-[11px] font-light text-zinc-400 max-w-sm mb-6">
                                Check the spelling, try fewer words, or pick one of these popular searches.
                            </p>

                            <div className="flex items-center justify-center gap-1.5 flex-wrap mb-8 max-w-xl">
                                {SEARCH_SUGGESTIONS.map((keyword: string) => (
                                    <Link
                                        key={keyword}
                                        href={`/search?q=${encodeURIComponent(keyword)}&page=1`}
                                        className="text-[10px] uppercase tracking-wider text-zinc-600 bg-zinc-50 hover:bg-zinc-200 border border-zinc-200 px-2.5 py-1 font-light transition-colors"
                                    >
                                        {keyword}
                                    </Link>
                                ))}
                            </div>

                            <button
                                onClick={clearSearch}
                                className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors cursor-pointer"
                            >
                                Clear Search
                            </button>
                        </div>
                    )}
            </div>
        </section>
    );
};

export const SearchResults: React.FC = () => (
    <Suspense fallback={null}>
        <SearchResultsInner />
    </Suspense>
);

export default SearchResults;
