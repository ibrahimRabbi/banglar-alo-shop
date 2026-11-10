import React from 'react';
import { X, Heart, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    viewProduct,
    addToCart,
    showToast,
  } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-[140] overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsWishlistOpen(false)}
      />

      {/* Slide-over Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-zinc-200">
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-zinc-900 fill-zinc-900" />
              <h2 className="text-xs uppercase tracking-[0.25em] font-light text-zinc-900">
                Saved Pieces ({wishlist.length})
              </h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-zinc-100">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 text-zinc-400">
                <Heart className="w-12 h-12 stroke-[1] mb-4 text-zinc-300" />
                <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-1">
                  Your wishlist is empty
                </p>
                <p className="text-[11px] font-light text-zinc-400 max-w-xs mb-6">
                  Save your favorite silhouettes by tapping the heart icon on any product card.
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              wishlist.map((item) => (
                <div key={item._id} className="py-4 flex gap-4">
                  <div
                    onClick={() => {
                      viewProduct(item._id);
                      setIsWishlistOpen(false);
                    }}
                    className="w-20 h-24 bg-zinc-100 flex-shrink-0 cursor-pointer overflow-hidden"
                  >
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4
                        onClick={() => {
                          viewProduct(item._id);
                          setIsWishlistOpen(false);
                        }}
                        className="text-xs font-light uppercase tracking-wider text-zinc-900 truncate cursor-pointer hover:text-black"
                      >
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs font-light text-zinc-900 tabular-nums">
                          ৳ {item.price.toLocaleString()}
                        </p>
                        {item.previous_price && (
                          <p className="text-[11px] font-light text-zinc-300 line-through tabular-nums">
                            ৳ {item.previous_price.toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 gap-2">
                      <button
                        onClick={() => {
                          viewProduct(item._id);
                          setIsWishlistOpen(false);
                        }}
                        className="text-[10px] uppercase tracking-wider font-light text-zinc-900 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>Select Size & Add</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                      <button
                        onClick={() => toggleWishlist(item)}
                        className="text-zinc-400 hover:text-zinc-900 p-1 transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistDrawer;
