import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, Truck, CreditCard, Banknote } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../context/StoreContext';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartTotal,
    deliveryCharge,
    clearCart,
    showToast,
  } = useStore();

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'bkash'>('cod');
  const [formData, setFormData] = useState({
    name: 'Ibrahim Rabbi',
    phone: '01712345678',
    address: 'House 14, Road 7, Banani',
    city: 'Dhaka',
    postalCode: '1213',
    notes: 'Please call before delivery.',
  });

  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen) return null;

  const grandTotal = cartTotal + deliveryCharge;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      showToast('Please fill out all required delivery fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const generatedOrder = `BAIT-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNumber(generatedOrder);
      setOrderComplete(true);
      setIsSubmitting(false);
      clearCart();
      showToast(`Order ${generatedOrder} confirmed!`, 'success');

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 65,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#18181b', '#71717a', '#a1a1aa'],
        });
      } catch (err) {
        console.error(err);
      }
    }, 900);
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setOrderComplete(false);
  };

  return (
    <div className="fixed inset-0 z-[160] overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
      />

      <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div className="relative bg-white w-full max-w-2xl shadow-2xl border border-zinc-200 p-6 sm:p-10 z-10">
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-900 transition-colors"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>

          {orderComplete ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-zinc-900 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-8 h-8" />
              </div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-400 font-light">
                Order Placed Successfully
              </p>
              <h3 className="text-2xl font-light uppercase tracking-[0.16em] text-zinc-900">
                Receipt {orderNumber}
              </h3>
              <p className="text-xs text-zinc-600 font-light max-w-md mx-auto leading-relaxed">
                Thank you for choosing BAIT. A dispatch confirmation SMS with courier tracking details will be sent to <span className="font-medium text-zinc-900">{formData.phone}</span>.
              </p>

              <div className="mt-8 p-5 bg-zinc-50 border border-zinc-200 text-left space-y-2 text-xs font-light">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Recipient:</span>
                  <span className="text-zinc-900 font-normal">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Delivery Address:</span>
                  <span className="text-zinc-900 font-normal text-right max-w-xs">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Payment:</span>
                  <span className="text-zinc-900 font-normal uppercase">
                    {paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : paymentMethod === 'bkash' ? 'bKash / Nagad' : 'Credit / Debit Card'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-zinc-200 text-sm font-normal">
                  <span className="uppercase tracking-wider">Total Due:</span>
                  <span className="tabular-nums">৳ {grandTotal.toLocaleString()} BDT</span>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={handleClose}
                  className="w-full bg-zinc-900 text-white py-3.5 uppercase text-xs font-light tracking-[0.2em] hover:bg-zinc-800 transition-colors"
                >
                  Return to Storefront
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="pb-4 border-b border-zinc-100">
                <span className="text-xs font-light tracking-[0.3em] uppercase text-zinc-900">
                  B A I T
                </span>
                <h3 className="text-xl font-light uppercase tracking-[0.18em] text-zinc-900 mt-1">
                  Express Checkout
                </h3>
              </div>

              <form onSubmit={handlePlaceOrder} className="mt-6 space-y-6">
                {/* Delivery Information */}
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-light text-zinc-400 mb-3 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5" />
                    <span>Shipping Address (Nationwide Delivery)</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-light">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-zinc-200 px-3 py-2.5 focus:outline-none focus:border-zinc-900 text-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Mobile Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full border border-zinc-200 px-3 py-2.5 focus:outline-none focus:border-zinc-900 text-zinc-800"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Delivery Address *</label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full border border-zinc-200 px-3 py-2.5 focus:outline-none focus:border-zinc-900 text-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">City / Division *</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full border border-zinc-200 px-3 py-2.5 focus:outline-none focus:border-zinc-900 text-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Postal Code</label>
                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        className="w-full border border-zinc-200 px-3 py-2.5 focus:outline-none focus:border-zinc-900 text-zinc-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Selection */}
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-light text-zinc-400 mb-3 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Select Payment Option</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        paymentMethod === 'cod'
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 hover:border-zinc-400 text-zinc-700'
                      }`}
                    >
                      <Banknote className="w-4 h-4 mb-1.5" />
                      <p className="text-[11px] font-normal uppercase tracking-wider">Cash on Delivery</p>
                      <p className="text-[9px] opacity-75 mt-0.5">Pay upon delivery</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('bkash')}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        paymentMethod === 'bkash'
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 hover:border-zinc-400 text-zinc-700'
                      }`}
                    >
                      <span className="text-xs font-bold block mb-1">MFS</span>
                      <p className="text-[11px] font-normal uppercase tracking-wider">bKash / Nagad</p>
                      <p className="text-[9px] opacity-75 mt-0.5">Instant MFS wallet</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 text-left border transition-all cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 hover:border-zinc-400 text-zinc-700'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 mb-1.5" />
                      <p className="text-[11px] font-normal uppercase tracking-wider">Card</p>
                      <p className="text-[9px] opacity-75 mt-0.5">Visa / Mastercard</p>
                    </button>
                  </div>
                </div>

                {/* Summary Table */}
                <div className="bg-zinc-50 p-4 border border-zinc-200 space-y-2 text-xs font-light">
                  <div className="flex justify-between text-zinc-600">
                    <span>Items Total ({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
                    <span className="tabular-nums">৳ {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Delivery Charge</span>
                    <span>{deliveryCharge === 0 ? 'FREE' : `৳ ${deliveryCharge}`}</span>
                  </div>
                  <div className="pt-2 border-t border-zinc-200 flex justify-between text-sm font-normal text-zinc-900 uppercase tracking-wider">
                    <span>Total Due</span>
                    <span className="tabular-nums">৳ {grandTotal.toLocaleString()} BDT</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-4 uppercase text-xs font-light tracking-[0.25em] transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Verifying Order...</span>
                  ) : (
                    <span>Confirm Order · ৳ {grandTotal.toLocaleString()} BDT</span>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
