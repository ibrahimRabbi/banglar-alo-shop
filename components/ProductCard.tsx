'use client';

import React from 'react';
import { Heart, Star } from 'lucide-react';
import { ProductCardData } from '@/types';
import { toggleWishlist } from '@/utils/WishList';
import { useWishlist } from '@/utils/Useshop';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface ProductCardProps {
  data: ProductCardData;
  compactHeight?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  data,
  compactHeight = false,
}) => {
  const {_id,coverImage,title,price,previous_price,category,rating,reviewsCount,} = data;

  const router = useRouter();
  const wishlist = useWishlist();
  const isSaved = wishlist.some((item) => item._id === _id);

  const handleToggleSave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist({
      _id,
      coverImage,
      title,
      price,
      previous_price,
      category,
    });
  };

  const handleCardClick = () => {
    router.push(`/details?id=${encodeURIComponent(_id)}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group block w-full cursor-pointer text-left focus:outline-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      <div
        className={`relative w-full overflow-hidden bg-zinc-100 ${compactHeight
            ? 'h-[230px] sm:h-[280px] md:h-[340px] lg:h-[380px]'
            : 'h-[260px] sm:h-[340px] md:h-[420px] lg:h-[500px] xl:h-[550px]'
          }`}
      >
        <Image
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          src={coverImage}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
        />

        {data.badge && (
          <div className="absolute left-2.5 top-2.5 z-10 border border-zinc-200/50 bg-white/95 px-2 py-0.5 text-[9px] font-light uppercase tracking-[0.2em] text-zinc-900 shadow-xs backdrop-blur-xs">
            {data.badge}
          </div>
        )}

        <div className="absolute bottom-2.5 left-2.5 z-10 bg-zinc-900/90 px-2 py-0.5 text-[9px] font-light uppercase tracking-widest text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {category?.replace(/-/g, ' ')}
        </div>
      </div>

      <div className="mt-2 flex items-start justify-between gap-2 sm:mt-3">
        <div className="min-w-0 space-y-0.5 sm:space-y-1">
          <h3 className="truncate text-[10px] font-light uppercase tracking-[0.12em] text-zinc-700 sm:text-xs sm:tracking-[0.15em]">
            {title}
          </h3>

          {!!rating && rating > 0 && (
            <div className="flex items-center gap-1 text-[10px] font-light text-zinc-500">
              <span className="flex items-center gap-0.5 font-normal text-zinc-800">
                <Star className="h-3 w-3 fill-zinc-900 text-zinc-900" />
                <span>{rating}</span>
              </span>
              <span>·</span>
              <span className="text-zinc-400">
                ({reviewsCount?.toLocaleString() ?? 0} reviews)
              </span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <p className="text-[10px] font-light tracking-wide text-zinc-500 sm:text-xs">
              ৳ {price.toLocaleString()}
            </p>

            {!!previous_price && previous_price > 0 && (
              <p className="text-[10px] font-light tracking-wide text-zinc-300 line-through sm:text-xs">
                ৳ {previous_price.toLocaleString()}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-sm transition-all duration-300 hover:bg-zinc-100 active:scale-90 sm:h-8 sm:w-8"
          onClick={handleToggleSave}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isSaved}
        >
          <Heart
            className={`h-4 w-4 transition-colors duration-200 ${isSaved
                ? 'fill-zinc-800 text-zinc-800'
                : 'text-zinc-400 hover:text-zinc-800'
              }`}
          />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
