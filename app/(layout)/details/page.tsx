'use client';

import React, { useEffect, useMemo, useState, Suspense } from 'react';
import {
    Heart,
    ChevronLeft,
    Star,
    ShieldCheck,
    Truck,
    RefreshCw,
} from 'lucide-react';
import { motion, Variants } from 'motion/react';
import { useRouter, useSearchParams } from 'next/navigation';

import ProductImageSlider from '@/components/Productimageslider';
import AlsoLikeProducts from '@/components/AlsoLikeProducts';
import Collapse from '@/components/Collapse';
import SizeGuideModal from '@/components/SizeGuideModal';
import EmailCaptureModal from '@/components/EmailCaptureModal';

import type { Product, Variant } from '@/types';

import { showToast } from '@/utils/Toast';
import { addToCart } from '@/utils/Cartservice';
import { toggleWishlist } from '@/utils/WishList';

import {
    useAuth,
    useGoHome,
    useUiPanel,
    useWishlist,
} from '@/utils/Useshop';

import { useGetSingleProductQuery } from '@/redux/features/products/productApi';

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type ProductDetailData = Pick<
    Product,
    '_id' | 'title' | 'price' | 'coverImage' | 'category'
> &
    Partial<
        Omit<
            Product,
            '_id' | 'title' | 'price' | 'coverImage' | 'category'
        >
    >;

interface SingleProductResponse {
    success: boolean;
    status: number;
    message: string;
    data: ProductDetailData;
}

/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

const OPTION_LABEL: Record<string, string> = {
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
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.08,
            duration: 0.45,
            ease: 'easeOut',
        },
    }),
};

/* -------------------------------------------------------------------------- */
/* Product Detail Content                                                     */
/* -------------------------------------------------------------------------- */

const ProductDetailContent: React.FC = () => {
    const params = useSearchParams();
    const productId = params.get('id');

    const router = useRouter();

    /* ----------------------------- Shared Hooks ---------------------------- */

    const goHome = useGoHome();
    const wishlist = useWishlist();
    const { isLoggedIn } = useAuth();

    const [, setCartOpen] = useUiPanel('cart');

    /* ----------------------------- API Request ----------------------------- */

    const {
        currentData: productResponse,
        isLoading: isFetchingProduct,
        isFetching,
        isError,
    } = useGetSingleProductQuery(productId ?? '', {
        skip: !productId,
    });

    const response = productResponse as
        | SingleProductResponse
        | undefined;

    const product: ProductDetailData | null = response?.data ?? null;

    const pageLoading =
        Boolean(productId) && (isFetchingProduct || isFetching);

    /* ------------------------------ Local State ---------------------------- */

    const [selectedColor, setSelectedColor] =
        useState<Variant | null>(null);

    const [selectedOption, setSelectedOption] =
        useState<string | null>(null);

    const [quantity, setQuantity] = useState<number>(1);

    const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

    const [emailCapOpen, setEmailCapOpen] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    /* --------------------------- Product Variants -------------------------- */

    const variants = product?.variants ?? [];

    const hasVariants = variants.length > 0;

    const hasSizeOptions =
        Boolean(selectedColor?.sizes?.length);

    const hasInventoryOptions = variants.some(
        (variant) => variant.sizes?.length > 0
    );

    /* -------------------------- Initialize Variant ------------------------- */

    useEffect(() => {
        if (!product) {
            setSelectedColor(null);
            setSelectedOption(null);
            setQuantity(1);
            return;
        }

        const firstVariant = product.variants?.[0] ?? null;

        setSelectedColor(firstVariant);

        const firstAvailableOption =
            firstVariant?.sizes?.find((option) => option.stock > 0);

        setSelectedOption(firstAvailableOption?.size ?? null);

        setQuantity(1);

        window.scrollTo({
            top: 0,
            behavior: 'instant',
        });
    }, [product]);

    /* --------------------------- Select Variant ---------------------------- */

    const selectVariant = (variant: Variant) => {
        setSelectedColor(variant);

        const firstAvailableOption = variant.sizes?.find(
            (option) => option.stock > 0
        );

        setSelectedOption(firstAvailableOption?.size ?? null);

        setQuantity(1);
    };

    /* ----------------------------- Slider Images --------------------------- */

    const sliderImages = useMemo(() => {
        if (!product) return [];

        const images = (selectedColor?.images ?? []).filter(Boolean);

        return images.length > 0
            ? images
            : [product.coverImage];
    }, [product, selectedColor]);

    /* ----------------------------- Loading UI ------------------------------ */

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

    /* ---------------------------- Not Found UI ----------------------------- */

    if (!productId || isError || !product) {
        return (
            <section className="min-h-screen pt-40 text-center">
                <p className="text-sm uppercase tracking-widest text-zinc-500">
                    Product not found
                </p>

                <button
                    onClick={goHome}
                    className="inline-block mt-4 text-xs underline text-zinc-800 cursor-pointer"
                >
                    Back to Storefront
                </button>
            </section>
        );
    }

    /* ---------------------------- Stock Handling --------------------------- */

    const selectedStock =
        selectedColor?.sizes?.find(
            (option) => option.size === selectedOption
        )?.stock ?? null;

    const anyInStock = hasInventoryOptions
        ? variants.some((variant) =>
            variant.sizes?.some((option) => option.stock > 0)
        )
        : true;

    const isOutOfStock =
        !anyInStock || selectedStock === 0;

    /* ---------------------------- Wishlist --------------------------------- */

    const isSaved = wishlist.some(
        (item) => item._id === product._id
    );

    const handleToggleSave = (
        e: React.MouseEvent<HTMLButtonElement>
    ) => {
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

    /* ----------------------------- Cart Item -------------------------------- */

    const cartItem = () => ({
        productId: product._id,
        title: product.title,
        price: product.price,
        color: selectedColor?.color ?? '',
        size: selectedOption ?? '',
        image:
            selectedColor?.images?.[0] ||
            product.coverImage,
    });

    /* ----------------------------- Add To Cart ----------------------------- */

    const handleAddToCart = () => {
        if (hasSizeOptions && !selectedOption) {
            showToast(
                'Please select a specification or size before adding to cart.',
                'error'
            );
            return;
        }

        if (isOutOfStock) {
            showToast('This product is currently out of stock.', 'error');
            return;
        }

        setIsLoading(true);

        try {
            addToCart(cartItem(), quantity);

            showToast('Added to bag!', 'success');

            setCartOpen(true);
        } catch {
            showToast('Unable to add this product to your bag.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    /* ------------------------------- Buy Now -------------------------------- */

    const handleBuyNow = () => {
        if (hasSizeOptions && !selectedOption) {
            showToast(
                'Please select a specification or size before proceeding.',
                'error'
            );
            return;
        }

        if (isOutOfStock) {
            showToast('This product is currently out of stock.', 'error');
            return;
        }

        if (!isLoggedIn) {
            setEmailCapOpen(true);
            return;
        }

        addToCart(cartItem(), quantity);

        setCartOpen(false);

        router.push('/checkout');
    };

    /* ----------------------------- Product Info ---------------------------- */

    const categoryLabel = product.category.replace(/-/g, ' ');

    const optionLabelText =
        product.optionLabel ||
        OPTION_LABEL[product.category] ||
        'Select Option';

    const discountPercentage =
        product.previous_price &&
            product.previous_price > product.price
            ? Math.round(
                ((product.previous_price - product.price) /
                    product.previous_price) *
                100
            )
            : 0;

    /* ---------------------------------------------------------------------- */
    /* Render                                                                 */
    /* ---------------------------------------------------------------------- */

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

                    <div className="text-[10px] hidden lg:flex uppercase tracking-widest text-zinc-400 font-light items-center gap-1.5">
                        <span>Category:</span>

                        <span className="font-normal text-zinc-800">
                            {categoryLabel}
                        </span>

                        {product.subCategory && (
                            <>
                                <span>/</span>
                                <span>{product.subCategory}</span>
                            </>
                        )}
                    </div>
                </div>

                {/* Main Product Layout */}

                <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-12">

                    {/* Product Image Slider */}

                    <motion.div
                        className="w-full lg:w-[58%] lg:sticky lg:top-28"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.5,
                            ease: 'easeOut',
                        }}
                    >
                        <ProductImageSlider
                            key={`${product._id}-${selectedColor?.color ?? 'default'}`}
                            images={sliderImages}
                            alt={`${product.title}${selectedColor?.color
                                ? ` - ${selectedColor.color}`
                                : ''
                                }`}
                            fallback={product.coverImage}
                        />
                    </motion.div>

                    {/* Purchase & Information Panel */}

                    <motion.div
                        className="w-full lg:w-[42%]"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: 0.5,
                            ease: 'easeOut',
                        }}
                    >

                        {/* Title & Wishlist */}

                        <motion.div
                            className="flex items-start justify-between gap-4"
                            custom={0}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                        >
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-light mb-1">
                                    {product.brand
                                        ? `${product.brand} · `
                                        : ''}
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
                                    className={`w-5 h-5 transition-colors duration-200 ${isSaved
                                        ? 'fill-zinc-800 text-zinc-800'
                                        : 'text-zinc-400 hover:text-zinc-800'
                                        }`}
                                />
                            </button>
                        </motion.div>

                        {/* Rating & Stock */}

                        <div className="flex items-center flex-wrap gap-2 mt-2.5 text-xs text-zinc-600 font-light">
                            {product.rating !== undefined &&
                                product.rating > 0 && (
                                    <>
                                        <div className="flex items-center gap-1 bg-zinc-900 text-white px-1.5 py-0.5 text-[10px] font-normal">
                                            <span>{product.rating}</span>

                                            <Star className="w-3 h-3 fill-white text-white" />
                                        </div>

                                        <span className="text-zinc-500 font-light">
                                            {product.reviewsCount?.toLocaleString() ?? 0}{' '}
                                            Customer Ratings & Reviews
                                        </span>

                                        <span>·</span>
                                    </>
                                )}

                            {anyInStock ? (
                                <span className="text-emerald-700 font-medium">
                                    In Stock
                                </span>
                            ) : (
                                <span className="text-red-600 font-medium">
                                    Out of Stock
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2 mt-3.5">
                            <div className="w-8 h-px bg-zinc-200" />
                            <div className="w-2 h-px bg-zinc-400" />
                        </div>

                        {/* Price */}

                        <motion.div
                            className="mt-4 space-y-1"
                            custom={1}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                        >
                            <div className="flex items-center gap-3 flex-wrap">
                                <p className="text-sm sm:text-base font-normal tracking-wide text-zinc-900 tabular-nums">
                                    ৳ {product.price.toLocaleString()} BDT
                                </p>

                                {product.previous_price && (
                                    <p className="text-xs sm:text-sm font-light tracking-wide text-zinc-400 line-through tabular-nums">
                                        ৳ {product.previous_price.toLocaleString()}
                                    </p>
                                )}

                                {discountPercentage > 0 && (
                                    <span className="bg-zinc-900 text-white text-[10px] uppercase tracking-wider px-2 py-0.5 font-light">
                                        Save {discountPercentage}%
                                    </span>
                                )}
                            </div>

                            <p className="text-[11px] text-zinc-500 font-light">
                                Inclusive of all regional VAT & customs.
                                Cash on Delivery (COD) supported.
                            </p>
                        </motion.div>

                        {/* Variant / Color Selection */}

                        {hasVariants && (
                            <motion.div
                                className="mt-7"
                                custom={2}
                                variants={fadeUp}
                                initial="hidden"
                                animate="visible"
                            >
                                <p className="text-[11px] font-light tracking-[0.25em] mb-2.5 uppercase text-zinc-500">
                                    Variant / Color:

                                    <span className="text-zinc-900 font-normal ml-1">
                                        {selectedColor?.color}
                                    </span>
                                </p>

                                <div className="flex items-start gap-2.5 sm:gap-3 flex-wrap">
                                    {variants.map((variant) => (
                                        <button
                                            key={variant.color}
                                            type="button"
                                            onClick={() => selectVariant(variant)}
                                            aria-label={variant.color}
                                            className="cursor-pointer"
                                        >
                                            <div
                                                className={`w-[60px] h-[60px] relative overflow-hidden transition-all duration-200 bg-zinc-100 ${selectedColor?.color === variant.color
                                                    ? 'ring-2 ring-zinc-900 ring-offset-2'
                                                    : 'border border-zinc-200 opacity-75 hover:opacity-100'
                                                    }`}
                                            >
                                                <img
                                                    src={
                                                        variant.images?.[0] ||
                                                        product.coverImage
                                                    }
                                                    alt={variant.color}
                                                    className="w-full h-full object-cover"
                                                    referrerPolicy="no-referrer"
                                                />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Size / Specification Selection */}

                        {hasSizeOptions && selectedColor && (
                            <motion.div
                                className="mt-7"
                                custom={3}
                                variants={fadeUp}
                                initial="hidden"
                                animate="visible"
                            >
                                <div className="flex items-center justify-between mb-2.5">
                                    <p className="text-[11px] font-light tracking-[0.25em] uppercase text-zinc-500">
                                        {optionLabelText}
                                    </p>

                                    {selectedOption && (
                                        <span className="text-[11px] font-light text-zinc-700">
                                            {selectedStock === 0
                                                ? 'Out of stock'
                                                : `${selectedStock} units left`}
                                        </span>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    {selectedColor.sizes.map((option) => (
                                        <button
                                            type="button"
                                            key={option.size}
                                            disabled={option.stock === 0}
                                            onClick={() => {
                                                if (option.stock > 0) {
                                                    setSelectedOption(option.size);
                                                    setQuantity(1);
                                                }
                                            }}
                                            className={`py-3 px-3.5 text-xs text-left border transition-all duration-150 uppercase tracking-wider font-light flex items-center justify-between ${option.stock === 0
                                                ? 'bg-zinc-50 text-zinc-300 border-zinc-200 cursor-not-allowed line-through'
                                                : selectedOption === option.size
                                                    ? 'bg-zinc-900 text-white border-zinc-900 font-normal cursor-pointer'
                                                    : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50/70 cursor-pointer'
                                                }`}
                                        >
                                            <span>{option.size}</span>

                                            <span className="text-[10px] opacity-75 lowercase tracking-normal">
                                                {option.stock === 0
                                                    ? 'out of stock'
                                                    : `${option.stock} in stock`}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Quantity & Size Guide */}

                        <div className="flex items-end justify-between mt-6">
                            <motion.div
                                custom={4}
                                variants={fadeUp}
                                initial="hidden"
                                animate="visible"
                            >
                                <p className="text-[11px] font-light tracking-[0.25em] mb-2 uppercase text-zinc-500">
                                    Quantity
                                </p>

                                <div className="flex items-center border border-zinc-200 w-fit bg-white">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((q) => Math.max(1, q - 1))
                                        }
                                        className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-light cursor-pointer"
                                        aria-label="Decrease quantity"
                                    >
                                        −
                                    </button>

                                    <span className="w-9 h-9 flex items-center justify-center text-[11px] font-light text-zinc-800 border-x border-zinc-200 tabular-nums">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((q) =>
                                                selectedStock !== null
                                                    ? Math.min(selectedStock, q + 1)
                                                    : q + 1
                                            )
                                        }
                                        disabled={
                                            selectedStock !== null &&
                                            quantity >= selectedStock
                                        }
                                        className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-light cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                        aria-label="Increase quantity"
                                    >
                                        +
                                    </button>
                                </div>
                            </motion.div>

                            {product.sizeGuide && (
                                <button
                                    type="button"
                                    onClick={() => setSizeGuideOpen(true)}
                                    className="text-[11px] font-light uppercase tracking-[0.2em] text-zinc-500 underline mb-1 cursor-pointer hover:text-zinc-900 transition-colors"
                                >
                                    Size Guide
                                </button>
                            )}
                        </div>

                        {/* Actions */}

                        <motion.div
                            custom={5}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            className="mt-7"
                        >
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={
                                    isLoading ||
                                    isOutOfStock ||
                                    (hasSizeOptions && !selectedOption)
                                }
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
                                type="button"
                                onClick={handleBuyNow}
                                disabled={
                                    isOutOfStock ||
                                    (hasSizeOptions && !selectedOption)
                                }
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

                        <motion.div
                            custom={6}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            className="mt-8"
                        >
                            {product.description && (
                                <p className="text-xs sm:text-sm font-light text-zinc-600 tracking-wide leading-relaxed">
                                    {product.description}
                                </p>
                            )}

                            <div className="space-y-1 mt-7">
                                <Collapse
                                    title="Technical Features & Overview"
                                    defaultOpen={true}
                                >
                                    <ul className="space-y-1.5 text-xs font-light text-zinc-500 tracking-wide">
                                        {product.details?.map((detail, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 shrink-0 mt-1.5" />

                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </Collapse>

                                <Collapse title="Materials, Build & In-the-Box">
                                    <ul className="space-y-1.5 text-xs font-light text-zinc-500 tracking-wide">
                                        {product.materials?.map((material, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0 mt-1.5" />

                                                <span>{material}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </Collapse>

                                <Collapse title="Care, Usage & Warranty Policy">
                                    <p className="text-xs font-light text-zinc-500 tracking-wide leading-relaxed">
                                        {product.careGuide}
                                    </p>
                                </Collapse>

                                <Collapse title="Shipping, Dispatch & COD Verification">
                                    <p className="text-xs font-light text-zinc-500 tracking-wide leading-relaxed">
                                        {product.deliveryInfo}
                                    </p>
                                </Collapse>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Recommendations */}

            <div className="mt-16 sm:mt-24 border-t border-zinc-100">
                {/* Recommendations */}
                <div className="mt-16 sm:mt-24 border-t border-zinc-100">
                    <AlsoLikeProducts
                        currentProductId={product._id}
                        category={product.category}
                        demography={product.demography ?? 'general'}
                        limit={12}
                    />
                </div>
            </div>

            {/* Size Guide Modal */}

            {product.sizeGuide && (
                <SizeGuideModal
                    isOpen={sizeGuideOpen}
                    onClose={() => setSizeGuideOpen(false)}
                    sizeChartImage={product.sizeGuide}
                    productTitle={product.title}
                    categoryLabel={categoryLabel}
                />
            )}

            {/* Email Capture Modal */}

            <EmailCaptureModal
                isOpen={emailCapOpen}
                onClose={() => setEmailCapOpen(false)}
            />
        </motion.section>
    );
};

/* -------------------------------------------------------------------------- */
/* Main Component                                                             */
/* -------------------------------------------------------------------------- */

export const ProductDetailPage: React.FC = () => {
    return (
        <Suspense
            fallback={
                <section className="min-h-screen pt-32 pb-16">
                    <div className="w-[92%] xl:w-[82%] mx-auto animate-pulse">
                        <div className="h-80 bg-zinc-100" />
                    </div>
                </section>
            }
        >
            <ProductDetailContent />
        </Suspense>
    );
};

export default ProductDetailPage;