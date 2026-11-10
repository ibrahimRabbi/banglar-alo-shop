import React from 'react';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { BsHandbag } from 'react-icons/bs';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartTotal,
    deliveryCharge,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    setIsCheckoutOpen,
    viewProduct,
  } = useStore();

  if (!isCartOpen) return null;

  const freeDeliveryThreshold = 3000;
  const progressPercent = Math.min(100, (cartTotal / freeDeliveryThreshold) * 100);
  const remainingForFree = Math.max(0, freeDeliveryThreshold - cartTotal);

  return (
    <div className="fixed inset-0 z-[140] overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Slide-over Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-zinc-200">
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BsHandbag className="w-4 h-4 text-zinc-900" />
              <h2 className="text-xs uppercase tracking-[0.25em] font-light text-zinc-900">
                Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-zinc-400 hover:text-zinc-900 transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="px-6 py-3.5 bg-zinc-50 border-b border-zinc-100 text-xs font-light">
            {remainingForFree > 0 ? (
              <p className="text-zinc-600">
                Add <span className="font-medium text-zinc-900">৳ {remainingForFree.toLocaleString()}</span> more for free standard delivery.
              </p>
            ) : (
              <p className="text-emerald-700 font-medium">
                You have unlocked free nationwide standard delivery!
              </p>
            )}
            <div className="w-full bg-zinc-200 h-1 mt-2 overflow-hidden">
              <div
                className="bg-zinc-900 h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-zinc-100">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 text-zinc-400">
                <BsHandbag className="w-12 h-12 stroke-[1] mb-4 text-zinc-300" />
                <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-1">
                  Your bag is currently empty
                </p>
                <p className="text-[11px] font-light text-zinc-400 max-w-xs mb-6">
                  Discover our minimal silhouettes and curated seasonal capsules.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div key={`${item.productId}-${item.color}-${item.size}`} className="py-4 flex gap-4">
                  <div
                    onClick={() => {
                      viewProduct(item.productId);
                      setIsCartOpen(false);
                    }}
                    className="w-20 h-24 bg-zinc-100 flex-shrink-0 cursor-pointer overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4
                        onClick={() => {
                          viewProduct(item.productId);
                          setIsCartOpen(false);
                        }}
                        className="text-xs font-light uppercase tracking-wider text-zinc-900 truncate cursor-pointer hover:text-black"
                      >
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-zinc-500 font-light mt-0.5 tracking-wide">
                        {item.color} · Size: {item.size}
                      </p>
                      <p className="text-xs font-light text-zinc-900 mt-1 tabular-nums">
                        ৳ {item.price.toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity stepper */}
                      <div className="flex items-center border border-zinc-200">
                        <button
                          onClick={() => updateCartQuantity(index, -1)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:text-zinc-900 text-xs cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-7 h-7 flex items-center justify-center text-xs font-light text-zinc-800 border-x border-zinc-200 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(index, 1)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:text-zinc-900 text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(index)}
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

          {/* Footer / Subtotal & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-zinc-200 bg-white space-y-4">
              <div className="space-y-1.5 text-xs font-light">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span className="text-zinc-900 font-normal tabular-nums">৳ {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Estimated Delivery</span>
                  <span className="text-zinc-900 font-normal">
                    {deliveryCharge === 0 ? 'FREE' : `৳ ${deliveryCharge}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-zinc-100 flex justify-between text-sm uppercase tracking-wider font-light text-zinc-900">
                  <span>Total</span>
                  <span className="font-normal tabular-nums">
                    ৳ {(cartTotal + deliveryCharge).toLocaleString()} BDT
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full bg-zinc-900 hover:bg-zinc-800 active:scale-[0.99] text-white py-4 uppercase text-xs font-light tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-zinc-400 text-center font-light tracking-wide">
                Tax included. Shipping calculated at final checkout.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
