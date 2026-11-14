'use client';

import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Home, ArrowRight, Package } from 'lucide-react';

export default function OrderSuccess() {
    const router = useRouter();

    return (
        <section className="min-h-screen my-36 flex items-start justify-center w-[80%] mx-auto">
            <div className="w-full max-w-lg mx-auto">

                {/* Success Icon */}
                <div className="flex justify-center mb-12">
                    <div className="relative">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                className="absolute inset-0 rounded-full border border-zinc-300"
                                initial={{ scale: 1, opacity: 0.5 }}
                                animate={{ scale: 1 + i * 0.5, opacity: 0 }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: i * 0.5,
                                    ease: 'easeOut',
                                }}
                            />
                        ))}

                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.1 }}
                            className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center relative z-10"
                        >
                            <svg viewBox="0 0 52 52" className="w-10 h-10">
                                <motion.path
                                    d="M14 27 L22 35 L38 18"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
                                />
                            </svg>
                        </motion.div>
                    </div>
                </div>

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-center mb-12"
                >
                    <p className="text-xs uppercase tracking-[0.4em] text-zinc-400 font-light mb-3">
                        Confirmed
                    </p>
                    <h1 className="text-3xl font-light uppercase tracking-[0.15em] text-zinc-800 mb-3">
                        Order Placed
                    </h1>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-8 h-px bg-zinc-200" />
                        <div className="w-2 h-px bg-zinc-400" />
                        <div className="w-8 h-px bg-zinc-200" />
                    </div>
                    <p className="text-sm font-light text-zinc-400 tracking-wide mt-4 max-w-xs mx-auto leading-relaxed">
                        Your order has been confirmed. We'll notify you when it's on its way.
                    </p>
                </motion.div>

                {/* Status Steps */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="rounded-sm border border-zinc-100 overflow-hidden mb-6"
                >
                    {[
                        { label: 'Order Confirmed', sub: 'Your order is successfully placed', done: true, delay: 0.7 },
                        { label: 'Processing', sub: 'We are preparing your items', done: false, delay: 0.8 },
                        { label: 'Out for Delivery', sub: 'Your package is on the way', done: false, delay: 0.9 },
                    ].map((step, i) => (
                        <motion.div
                            key={step.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: step.delay }}
                            className={`flex items-center gap-4 px-6 py-4 ${i !== 2 ? 'border-b border-zinc-100' : ''}`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${step.done ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
                                {step.done ? (
                                    <svg viewBox="0 0 12 12" className="w-3.5 h-3.5">
                                        <path d="M2.5 6L5 8.5L9.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                    </svg>
                                ) : (
                                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                                )}
                            </div>
                            <div className="flex flex-col">
                                <span className={`text-sm tracking-wide ${step.done ? 'text-zinc-800 font-medium' : 'text-zinc-400 font-light'}`}>
                                    {step.label}
                                </span>
                                <span className="text-xs text-zinc-400 font-light mt-0.5">{step.sub}</span>
                            </div>
                            {step.done && (
                                <span className="ml-auto text-xs uppercase tracking-[0.15em] text-zinc-500 font-light">
                                    Done
                                </span>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="space-y-3"
                >
                    <button
                        onClick={() => router.push('/')}
                        className="w-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs uppercase tracking-[0.2em] font-light py-4 px-6 rounded-sm transition-all flex items-center justify-center gap-3 group"
                    >
                        <Home className="w-4 h-4" />
                        <span>Back to Home</span>
                    </button>

                    <button
                        onClick={() => router.push('/dashboard/order')}
                        className="w-full bg-transparent hover:bg-zinc-50 text-zinc-700 border border-zinc-200 text-xs uppercase tracking-[0.2em] font-light py-4 px-6 rounded-sm transition-all flex items-center justify-center gap-3 group"
                    >
                        <Package className="w-4 h-4" />
                        <span>Track My Order</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform ml-auto" />
                    </button>
                </motion.div>

                {/* Secure badge */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-400 font-light tracking-widest uppercase"
                >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Secured by SSLCommerz</span>
                </motion.div>

            </div>
        </section>
    );
}