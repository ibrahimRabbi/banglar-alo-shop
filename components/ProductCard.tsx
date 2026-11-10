'use client';
import React from 'react';
import { Heart, Star } from 'lucide-react';
import { Product } from '@/types';
import { toggleWishlist } from '@/utils/WishList';
import { useViewProduct, useWishlist } from '@/utils/Useshop';
 

interface ProductCardProps {
  data: Product;
  compactHeight?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ data, compactHeight = false }) => {
  const { _id, coverImage, title, price, previous_price, category, rating, reviewsCount } = data;
  const viewProduct = useViewProduct();
  const isSaved = useWishlist().some((i) => i._id === _id);

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({ _id, coverImage, title, price, previous_price, category });
  };

  const handleCardClick = () => viewProduct(data);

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
        className={`w-full overflow-hidden bg-zinc-100 relative ${compactHeight
            ? 'h-[230px] sm:h-[280px] md:h-[340px] lg:h-[380px]'
            : 'h-[260px] sm:h-[340px] md:h-[420px] lg:h-[500px] xl:h-[550px]'
          }`}
      >
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
          src={coverImage}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {data.badge && (
          <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] font-light text-zinc-900 border border-zinc-200/50 shadow-xs">
            {data.badge}
          </div>
        )}

        <div className="absolute bottom-2.5 left-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-zinc-900/90 text-white px-2 py-0.5 text-[9px] uppercase tracking-widest font-light">
          {category.replace('-', ' ')}
        </div>
      </div>

      <div className="mt-2 sm:mt-3 flex items-start justify-between gap-2">
        <div className="space-y-0.5 sm:space-y-1 min-w-0">
          <h3 className="uppercase tracking-[0.12em] sm:tracking-[0.15em] font-light text-zinc-700 truncate text-[10px] sm:text-xs">
            {title}
          </h3>

          {rating && (
            <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-light">
              <span className="flex items-center gap-0.5 text-zinc-800 font-normal">
                <Star className="w-3 h-3 fill-zinc-900 text-zinc-900" />
                <span>{rating}</span>
              </span>
              <span>·</span>
              <span className="text-zinc-400">({reviewsCount?.toLocaleString()} reviews)</span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <p className="text-[10px] sm:text-xs font-light text-zinc-500 tracking-wide">৳ {price.toLocaleString()}</p>
            {previous_price && (
              <p className="text-[10px] sm:text-xs font-light text-zinc-300 tracking-wide line-through">
                ৳ {previous_price.toLocaleString()}
              </p>
            )}
          </div>
        </div>

        <button
          className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-zinc-100 rounded-sm transition-all duration-300 active:scale-90"
          onClick={handleToggleSave}
          aria-label="Add to wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${isSaved ? 'fill-zinc-800 text-zinc-800' : 'text-zinc-400 hover:text-zinc-800'
              }`}
          />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;