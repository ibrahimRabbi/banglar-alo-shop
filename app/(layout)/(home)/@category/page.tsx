'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DEPARTMENTS } from '@/data/storeContent';
import { useSetDepartment } from '@/utils/Useshop';

export const CategoryShowcase: React.FC = () => {
    const onSelect = useSetDepartment();

    // Exclude Sports & Fitness and Hair Care
    const showcaseDepartments = DEPARTMENTS.filter(
        (dept) => !['sports', 'hair-care'].includes(dept.key)
    );

    return (
        <section className="py-14 sm:py-20 bg-white border-b border-zinc-200">
            <div className="w-[94%] sm:w-[92%] mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12">
                    <div>
                        <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400 font-light mb-1.5">
                            Traditional Multi-Department Store
                        </p>

                        <h2 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.16em] text-zinc-900">
                            Explore By Category
                        </h2>
                    </div>

                    <p className="text-xs font-light text-zinc-500 tracking-wide mt-2 sm:mt-0 max-w-md">
                        {showcaseDepartments.map((dept) => dept.label).join(', ')}.
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
                    {showcaseDepartments.map((dept) => (
                        <div
                            key={dept.key}
                            onClick={() => onSelect(dept.key)}
                            className="group cursor-pointer block relative overflow-hidden bg-zinc-100 border border-zinc-200 hover:border-zinc-900 transition-all duration-300"
                        >
                            <div className="aspect-[4/5] w-full overflow-hidden relative">
                                <img
                                    src={dept.image}
                                    alt={dept.label}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    referrerPolicy="no-referrer"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                            </div>

                            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-white flex items-end justify-between">
                                <div>
                                    <span className="text-[8px] uppercase tracking-[0.2em] text-zinc-300 font-light block">
                                        {dept.count}+ items
                                    </span>

                                    <h3 className="text-xs sm:text-sm font-light uppercase tracking-wider text-white mt-0.5 leading-tight">
                                        {dept.label}
                                    </h3>
                                </div>

                                <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center text-white group-hover:bg-white group-hover:text-zinc-900 transition-colors shrink-0">
                                    <ArrowUpRight className="w-3 h-3" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryShowcase;