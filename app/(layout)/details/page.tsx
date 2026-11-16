'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { Heart, ChevronLeft, Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { motion, Variants } from 'motion/react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProductImageSlider from '@/components/Productimageslider';
import AlsoLikeProducts from '@/components/AlsoLikeProducts';
import Collapse from '@/components/Collapse';
import SizeGuideModal from '@/components/SizeGuideModal';
import EmailCaptureModal from '@/components/EmailCaptureModal';
import { PRODUCTS } from '@/data/products';
import type { Category, Product, Variant } from '@/types';
import { showToast } from '@/utils/Toast';
import { addToCart } from '@/utils/Cartservice';
import { toggleWishlist } from '@/utils/WishList';
import { useAuth, useGoHome, useUiPanel, useWishlist } from '@/utils/Useshop';

/* ------------------------------------------------------------------ */
/* Data fetching by slug                                               */
/* ------------------------------------------------------------------ */
// Ekhon products.ts theke pore. Real API-te gele shudhu ei function bodlabe
// (jemon fetch(`/api/products/${slug}`)).
const getProductBySlug = async (slug: string): Promise<Product | null> => {
    const found = PRODUCTS.find((p) => p.slug === slug && p.isActive !== false);
    return found ?? null;
};

const OPTION_LABEL: Record<Category, string> = {
    clothing: 'Select Size',
    grocery: 'Select Pack Size',
    electronics: 'Select Edition',
    household: 'Select Configuration',
    sports: 'Select Weight Tier',
    'mens-care': 'Select Kit',
    'womens-care': 'Select Volume & Bundle',
    'hair-care': 'Select Attachment Kit',
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.45, ease: 'easeOut' },
    }),
};

const ProductDetailContent: React.FC = () => {
    const params = useSearchParams();
    const slug = params?.get('slug');

    // ---- shared state (store chhara): localStorage + panel events ----
    const goHome = useGoHome();
    const router = useRouter();
    const wishlist = useWishlist();
    const { isLoggedIn } = useAuth();
    const [, setCartOpen] = useUiPanel('cart');

    const [product, setProduct] = useState<Product | null>(null);
    const [pageLoading, setPageLoading] = useState(true);
    const [selectedColor, setSelectedColor] = useState<Variant | null>(null);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [quantity, setQuantity] = useState<number>(1);
    const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
    const [emailCapOpen, setEmailCapOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // 1) slug bodlale product fetch
    useEffect(() => {
        let cancelled = false;
        setPageLoading(true);

        if (!slug) {
            setProduct(null);
            setPageLoading(false);
            return;
        }

        getProductBySlug(slug).then((p) => {
            if (cancelled) return;
            setProduct(p);
            setPageLoading(false);
        });

        return () => {
            cancelled = true;
        };
    }, [slug]);

    // 2) product load hole prothom variant + prothom in-stock option select
    useEffect(() => {
        if (product && product.variants?.length > 0) {
            const first = product.variants[0];
            setSelectedColor(first);
            setSelectedOption(first.sizes.find((s) => s.stock > 0)?.size ?? null);
            setQuantity(1);
            window.scrollTo({ top: 0 });
        }
    }, [product]);

    const selectVariant = (variant: Variant) => {
        setSelectedColor(variant);
        setSelectedOption(variant.sizes.find((s) => s.stock > 0)?.size ?? null);
        setQuantity(1);
    };

    const sliderImages = useMemo(() => {
        if (!product || !selectedColor) return [];
        const imgs = (selectedColor.images ?? []).filter(Boolean);
        return imgs.length > 0 ? imgs : [product.coverImage];
    }, [product, selectedColor]);

    /* ---------------- loading / not found ---------------- */
    if (pageLoading) {
        return (
            <section className="min-h-screen pt-32 pb-16">
                <div className="w-[92%] xl:w-[82%] mx-auto flex flex-col lg:flex-row gap-10 animate-pulse">
                    <div className="lg:w-[60%] aspect-[4/5] bg-zinc-100" />
                    <div className="lg:w-[40%] space-y-4">
                        <div className="h-3 w-1/3 bg-zinc-100" />
                        <div className="h-6 w-3/4 bg-zinc-100" />
                        <div className="h-5 w-1/4 bg-zinc-100" />
                        <div className="h-40 w-full bg-zinc-100" />
                    </div>
                </div>
            </section>
        );
    }

    if (!product || !selectedColor) {
        return (
            <section className="min-h-screen pt-40 text-center">
                <p className="text-sm uppercase tracking-widest text-zinc-500">Product not found</p>
                <button onClick={goHome} className="inline-block mt-4 text-xs underline text-zinc-800 cursor-pointer">
                    Back to Storefront
                </button>
            </section>
        );
    }

    const isSaved = wishlist.some((i) => i._id === product._id);
    const selectedStock = selectedColor.sizes?.find((s) => s.size === selectedOption)?.stock ?? null;
    const isOutOfStock = selectedStock === 0;
    const anyInStock = product.variants.some((v) => v.sizes.some((s) => s.stock > 0));

    const cartItem = () => ({
        productId: product._id,
        slug: product.slug,
        title: product.title,
        price: product.price,
        color: selectedColor.color,
        size: selectedOption as string,
        image: selectedColor.images[0] || product.coverImage,
    });

    const handleToggleSave = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist({
            _id: product._id,
            coverImage: product.coverImage,
            title: product.title,
            price: product.price,
            previous_price: product.previous_price,
            category: product.category,
        });
    };

    // Add to Cart: localStorage-e save ('guestCart') -> toast -> cart drawer open
    const handleAddToCart = () => {
        if (!selectedOption) {
            showToast('Please select a specification or size before adding to cart.', 'error');
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            addToCart(cartItem(), quantity); // sync: localStorage-e set hoye jay
            showToast('Added to bag!', 'success');
            setIsLoading(false);
            setCartOpen(true); // save hoyar por drawer khule
        }, 450);
    };

    const handleBuyNow = () => {
        if (!selectedOption) {
            showToast('Please select a specification or size before proceeding.', 'error');
            return;
        }
        if (!isLoggedIn) {
            setEmailCapOpen(true);
            return;
        }
        addToCart(cartItem(), quantity); // addToCart drawer khole dey
        setCartOpen(false); // Buy Now-te drawer lagbe na
        router.push('/checkout');
    };

    const categoryLabel = product.category.replace('-', ' ');
    const optionLabelText = product.optionLabel || OPTION_LABEL[product.category] || 'Select Option';

    return (
        <motion.section
            className="min-h-screen lg:pt-36 pt-28 pb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="w-[92%] md:w-[90%] xl:w-[82%] mx-auto">
                {/* Breadcrumb & Back */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={goHome}
                        className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-zinc-400 hover:text-zinc-800 transition-colors cursor-pointer group"
                    >
                        <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Storefront</span>
                    </button>

                    <div className="text-[10px] hidden lg:block uppercase tracking-widest text-zinc-400 font-light flex items-center gap-1.5">
                        <span>Category:</span>
                        <span className="font-normal text-zinc-800">{categoryLabel}</span>
                        {product.subCategory && (
                            <>
                                <span>/</span>
                                <span>{product.subCategory}</span>
                            </>
                        )}
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-12">
                    {/* IMAGE SLIDER (color bodlale key diye reset hoy) */}
                    <motion.div
                        className="w-full lg:w-[58%] lg:sticky lg:top-28"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                        <ProductImageSlider
                            key={`${product._id}-${selectedColor.color}`}
                            images={sliderImages}
                            alt={`${product.title} - ${selectedColor.color}`}
                            fallback={product.coverImage}
                        />
                    </motion.div>

                    {/* PURCHASE & INFO PANEL */}
                    <motion.div
                        className="w-full lg:w-[42%]"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                        {/* Title & Wishlist */}
                        <motion.div className="flex items-start justify-between gap-4" custom={0} variants={fadeUp} initial="hidden" animate="visible">
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-light mb-1">
                                    {product.brand ? `${product.brand} · ` : ''}
                                    {categoryLabel}
                                </p>
                                <h1 className="text-base sm:text-lg lg:text-xl uppercase tracking-[0.14em] font-light text-zinc-900 leading-snug">
                                    {product.title}
                                </h1>
                            </div>

                            <button
                                onClick={handleToggleSave}
                                className="flex-shrink-0 p-2 hover:bg-zinc-100 rounded-sm transition-colors mt-1"
                                aria-label="Add to wishlist"
                            >
                                <Heart
                                    className={`w-5 h-5 transition-colors duration-200 ${isSaved ? 'fill-zinc-800 text-zinc-800' : 'text-zinc-400 hover:text-zinc-800'}`}
                                />
                            </button>
                        </motion.div>

                        {/* Rating */}
                        {product.rating && (
                            <div className="flex items-center gap-2 mt-2.5 text-xs text-zinc-600 font-light">
                                <div className="flex items-center gap-1 bg-zinc-900 text-white px-1.5 py-0.5 text-[10px] font-normal">
                                    <span>{product.rating}</span>
                                    <Star className="w-3 h-3 fill-white text-white" />
                                </div>
                                <span className="text-zinc-500 font-light">{product.reviewsCount?.toLocaleString()} Customer Ratings & Reviews</span>
                                <span>·</span>
                                {anyInStock ? (
                                    <span className="text-emerald-700 font-medium">In Stock</span>
                                ) : (
                                    <span className="text-red-600 font-medium">Out of Stock</span>
                                )}
                            </div>
                        )}

                        <div className="flex items-center gap-2 mt-3.5">
                            <div className="w-8 h-px bg-zinc-200" />
                            <div className="w-2 h-px bg-zinc-400" />
                        </div>

                        {/* Price */}
                        <motion.div className="mt-4 space-y-1" custom={1} variants={fadeUp} initial="hidden" animate="visible">
                            <div className="flex items-center gap-3">
                                <p className="text-sm sm:text-base font-normal tracking-wide text-zinc-900 tabular-nums">৳ {product.price.toLocaleString()} BDT</p>
                                {product.previous_price && (
                                    <p className="text-xs sm:text-sm font-light tracking-wide text-zinc-400 line-through tabular-nums">
                                        ৳ {product.previous_price.toLocaleString()}
                                    </p>
                                )}
                                {product.previous_price && product.previous_price > product.price && (
                                    <span className="bg-zinc-900 text-white text-[10px] uppercase tracking-wider px-2 py-0.5 font-light">
                                        Save {Math.round(((product.previous_price - product.price) / product.previous_price) * 100)}%
                                    </span>
                                )}
                            </div>
                            <p className="text-[11px] text-zinc-500 font-light">Inclusive of all regional VAT & customs. Cash on Delivery (COD) supported.</p>
                        </motion.div>

                        {/* Variant / Color */}
                        <motion.div className="mt-7" custom={2} variants={fadeUp} initial="hidden" animate="visible">
                            <p className="text-[11px] font-light tracking-[0.25em] mb-2.5 uppercase text-zinc-500">
                                Variant / Color: <span className="text-zinc-900 font-normal">{selectedColor.color}</span>
                            </p>
                            <div className="flex items-start gap-2.5 sm:gap-3 flex-wrap">
                                {product.variants.map((variant) => (
                                    <button key={variant.color} type="button" onClick={() => selectVariant(variant)} aria-label={variant.color} className="cursor-pointer">
                                        <div
                                            className={`w-[60px] h-[60px] relative overflow-hidden transition-all duration-200 bg-zinc-100 ${selectedColor.color === variant.color ? 'ring-2 ring-zinc-900 ring-offset-2' : 'border border-zinc-200 opacity-75 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={variant.images[0] || product.coverImage} alt={variant.color} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Size / Spec */}
                        <motion.div className="mt-7" custom={3} variants={fadeUp} initial="hidden" animate="visible">
                            <div className="flex items-center justify-between mb-2.5">
                                <p className="text-[11px] font-light tracking-[0.25em] uppercase text-zinc-500">{optionLabelText}</p>
                                {selectedOption && (
                                    <span className="text-[11px] font-light text-zinc-700">{selectedStock === 0 ? 'Out of stock' : `${selectedStock} units left`}</span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                {selectedColor.sizes.map((opt) => (
                                    <div
                                        key={opt.size}
                                        onClick={() => opt.stock > 0 && (setSelectedOption(opt.size), setQuantity(1))}
                                        className={`py-3 px-3.5 text-xs text-left border transition-all duration-150 uppercase tracking-wider font-light flex items-center justify-between ${opt.stock === 0
                                                ? 'bg-zinc-50 text-zinc-300 border-zinc-200 cursor-not-allowed line-through'
                                                : selectedOption === opt.size
                                                    ? 'bg-zinc-900 text-white border-zinc-900 font-normal cursor-pointer'
                                                    : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50/70 cursor-pointer'
                                            }`}
                                    >
                                        <span>{opt.size}</span>
                                        <span className="text-[10px] opacity-75 lowercase tracking-normal">{opt.stock === 0 ? 'out of stock' : `${opt.stock} in stock`}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Quantity & Size Guide */}
                        <div className="flex items-end justify-between mt-6">
                            <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible">
                                <p className="text-[11px] font-light tracking-[0.25em] mb-2 uppercase text-zinc-500">Quantity</p>
                                <div className="flex items-center border border-zinc-200 w-fit bg-white">
                                    <button
                                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                        className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-light cursor-pointer"
                                        aria-label="Decrease quantity"
                                    >
                                        −
                                    </button>
                                    <span className="w-9 h-9 flex items-center justify-center text-[11px] font-light text-zinc-800 border-x border-zinc-200 tabular-nums">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity((q) => (selectedStock ? Math.min(selectedStock, q + 1) : q + 1))}
                                        className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-light cursor-pointer"
                                        aria-label="Increase quantity"
                                    >
                                        +
                                    </button>
                                </div>
                            </motion.div>

                            {/* sizeGuide field-e data thakle tobei button dekhabe */}
                            {product.sizeGuide && (
                                <button
                                    onClick={() => setSizeGuideOpen(true)}
                                    className="text-[11px] font-light uppercase tracking-[0.2em] text-zinc-500 underline mb-1 cursor-pointer hover:text-zinc-900 transition-colors"
                                >
                                    Size Guide
                                </button>
                            )}
                        </div>

                        {/* Actions */}
                        <motion.div custom={5} variants={fadeUp} initial="hidden" animate="visible" className="mt-7">
                            <button
                                onClick={handleAddToCart}
                                disabled={isLoading || isOutOfStock}
                                className="w-full bg-zinc-900 hover:bg-zinc-800 active:scale-[0.99] text-white py-4 uppercase text-xs font-light tracking-[0.25em] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 cursor-pointer"
                            >
                                {isLoading ? (
                                    <>
                                        <span className="relative inline-flex rounded-full h-4 w-4 border-2 border-white border-t-transparent animate-spin" />
                                        <span>Adding to Bag...</span>
                                    </>
                                ) : isOutOfStock ? (
                                    'Out of Stock'
                                ) : (
                                    'Add to Cart'
                                )}
                            </button>

                            <button
                                onClick={handleBuyNow}
                                disabled={isOutOfStock}
                                className="w-full border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-50 active:scale-[0.99] text-zinc-800 py-4 mt-3 uppercase text-xs font-light tracking-[0.25em] transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            >
                                Buy Now (Cash on Delivery / Card)
                            </button>
                        </motion.div>

                        {/* Trust Markers */}
                        <div className="grid grid-cols-3 gap-2 py-4 mt-5 border-y border-zinc-100 text-center text-zinc-500 text-[10px] uppercase tracking-wider font-light">
                            <div className="flex flex-col items-center gap-1">
                                <Truck className="w-4 h-4 text-zinc-800" />
                                <span>Fast 24-48h Dispatch</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                                <ShieldCheck className="w-4 h-4 text-zinc-800" />
                                <span>100% Authentic Guarantee</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                                <RefreshCw className="w-4 h-4 text-zinc-800" />
                                <span>14-Day Free Returns</span>
                            </div>
                        </div>

                        {/* Description & Collapses */}
                        <motion.div custom={6} variants={fadeUp} initial="hidden" animate="visible" className="mt-8">
                            <p className="text-xs sm:text-sm font-light text-zinc-600 tracking-wide leading-relaxed">{product.description}</p>

                            <div className="space-y-1 mt-7">
                                <Collapse title="Technical Features & Overview" defaultOpen={true}>
                                    <ul className="space-y-1.5 text-xs font-light text-zinc-500 tracking-wide">
                                        {product.details?.map((detail, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 shrink-0 mt-1.5" />
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </Collapse>

                                <Collapse title="Materials, Build & In-the-Box">
                                    <ul className="space-y-1.5 text-xs font-light text-zinc-500 tracking-wide">
                                        {product.materials?.map((mat, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0 mt-1.5" />
                                                <span>{mat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </Collapse>

                                <Collapse title="Care, Usage & Warranty Policy">
                                    <p className="text-xs font-light text-zinc-500 tracking-wide leading-relaxed">{product.careGuide}</p>
                                </Collapse>

                                <Collapse title="Shipping, Dispatch & COD Verification">
                                    <p className="text-xs font-light text-zinc-500 tracking-wide leading-relaxed">{product.deliveryInfo}</p>
                                </Collapse>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Recommendations */}
            <div className="mt-16 sm:mt-24 border-t border-zinc-100">
                <AlsoLikeProducts currentProductId={product._id} category={product.category} />
            </div>

            {/* sizeGuide data thakle tobei modal render hobe */}
            {product.sizeGuide && (
                <SizeGuideModal
                    isOpen={sizeGuideOpen}
                    onClose={() => setSizeGuideOpen(false)}
                    sizeChartImage={product.sizeGuide}
                    productTitle={product.title}
                    categoryLabel={categoryLabel}
                />
            )}
            <EmailCaptureModal isOpen={emailCapOpen} onClose={() => setEmailCapOpen(false)} />
        </motion.section>
    );
};

// useSearchParams-er jonno Suspense lage (Next.js build error eriye chole)
export const ProductDetailPage: React.FC = () => (
    <Suspense fallback={null}>
        <ProductDetailContent />
    </Suspense>
);

export default ProductDetailPage;