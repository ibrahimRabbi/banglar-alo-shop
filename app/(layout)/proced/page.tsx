
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, CreditCard, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { Address } from '@/types';
import { showToast } from '@/utils/Toast';
import { clearCart } from '@/utils/Cartservice';
import { useCart } from '@/utils/Useshop';
import EmailCaptureModal from '@/components/EmailCaptureModal';
import { calcShipping } from '@/components/Chekoutsummery';
import { useGetMyProfileQuery } from '@/redux/features/auth/authApi';
import { useCreateOrderMutation } from '@/redux/features/order/orderApi';

import PaymentMethodSection, {
    INITIAL_PAYMENT,
    buildPaymentPayload,
    validatePayment,
    type PaymentDetails,
    type PaymentErrors,
    type PaymentMethod,
} from './_components/Paymentmethodsection';

import PaymentSummary from './_components/paymentSummery';

const GUEST_ADDRESS_KEY = 'guestAddresses';
const SELECTED_ADDRESS_KEY = 'checkoutAddressId';

// Frontend payment method → backend payment type
const PAYMENT_TYPE: Record<
    PaymentMethod,
    'COD' | 'mobail-banking' | 'card'
> = {
    cod: 'COD',
    bkash: 'mobail-banking',
    card: 'card',
};

const STEPS = ['Delivery', 'Payment', 'Confirmation'];

export default function PaymentPage() {
    const router = useRouter();

    const { items, count, subtotal } = useCart();

    const {
        data: user,
        isLoading: profileLoading,
        refetch: refetchProfile,
    } = useGetMyProfileQuery({});

    const isLoggedIn = !!user?.data;

    const [createOrder] = useCreateOrderMutation();

    const [ready, setReady] = useState(false);
    const [address, setAddress] = useState<Address | null>(null);
    const [details, setDetails] =
        useState<PaymentDetails>(INITIAL_PAYMENT);

    const [errors, setErrors] = useState<PaymentErrors>({});
    const [isPlacing, setIsPlacing] = useState(false);
    const [placed, setPlaced] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [authModalOpen, setAuthModalOpen] = useState(false);

    // Load selected delivery address
    useEffect(() => {
        try {
            const list: Address[] = JSON.parse(
                localStorage.getItem(GUEST_ADDRESS_KEY) || '[]'
            );

            const id = localStorage.getItem(SELECTED_ADDRESS_KEY);

            setAddress(
                list.find((a) => a._id === id) ??
                list[0] ??
                null
            );
        } catch {
            setAddress(null);
        }

        setReady(true);
    }, []);

    const shipping = address
        ? calcShipping(subtotal, address.district)
        : 0;

    const total = subtotal + shipping;

    const cartEmpty = ready && items.length === 0 && !placed;

    // Update payment details
    const handleChange = (patch: Partial<PaymentDetails>) => {
        setDetails((prev) => ({
            ...prev,
            ...patch,
        }));

        setErrors((prev) => {
            const next = { ...prev };

            (
                Object.keys(patch) as (keyof PaymentDetails)[]
            ).forEach((key) => {
                delete next[key];
            });

            return next;
        });
    };

    // Place order
    const placeOrder = async () => {
        if (profileLoading || isPlacing) return;

        if (!isLoggedIn) {
            setAuthModalOpen(true);
            return;
        }

        if (!address?._id) {
            showToast(
                'Please select a delivery address first.',
                'error'
            );
            return;
        }

        if (items.length === 0) {
            showToast('Your cart is empty.', 'error');
            return;
        }

        // Validate cart items before sending to backend
        const invalidItem = items.find(
            (item) =>
                !item.productId ||
                !item.seller_id ||
                !item.color?.trim() ||
                !item.size?.trim() ||
                !Number.isFinite(Number(item.quantity)) ||
                Number(item.quantity) < 1
        );

        if (invalidItem) {
            showToast(
                'Some cart items are missing product, seller, color, size, or quantity information.',
                'error'
            );

            console.error('Invalid cart item:', invalidItem);
            return;
        }

        // Validate payment details
        const found = validatePayment(details);

        setErrors(found);

        if (Object.keys(found).length > 0) {
            showToast(
                'Please check your payment details.',
                'error'
            );
            return;
        }

        setIsPlacing(true);
        setErrorMessage(null);

        // Safe payment information only
        const pay = buildPaymentPayload(details);

        const paymentInfo =
            pay.method === 'bkash'
                ? {
                    bkashNumber: pay.bkashNumber,
                    trxId: pay.trxId,
                }
                : pay.method === 'card'
                    ? {
                        brand: pay.brand,
                        last4: pay.last4,
                    }
                    : undefined;

        // Required item data sent to backend
        const orderItems = items.map((item) => ({
            productId: item.productId,
            seller_id: item.seller_id,
            color: item.color,
            size: item.size,
            quantity: Number(item.quantity),
        }));

        // Complete order payload
        const orderData = {
            items: orderItems,

            totalItems: count,
            subtotal,
            shippingCharge: shipping,
            discount: 0,
            grossTotal: total,

            deliverDetails: {
                fullName: address.fullName,
                phoneNumber: address.phoneNumber,
                district: address.district,
                address: address.address,
                additionalInstruction:
                    address.additionalInstruction ?? '',
            },

            paymentType: PAYMENT_TYPE[details.method],
            paymentInfo,
        };

        // Debug: inspect exactly what is being sent
        console.log('ORDER REQUEST PAYLOAD:', orderData);
        console.log('ORDER ITEMS:', orderData.items);

        try {
            const res = await createOrder(orderData).unwrap();

            if (res?.status === 201 || res?.success) {
                showToast(
                    details.method === 'cod'
                        ? 'Order placed successfully'
                        : 'Payment received. Order placed!',
                    'success'
                );

                setPlaced(true);
                setDetails(INITIAL_PAYMENT);

                clearCart();

                const orderId = res?.data?.orderId;

                setTimeout(() => {
                    router.replace(
                        orderId
                            ? `/success?orderId=${orderId}`
                            : '/success'
                    );
                }, 1000);

                return;
            }

            setErrorMessage(
                res?.message ||
                'Order could not be placed. Please try again.'
            );
        } catch (err: any) {
            setErrorMessage(
                err?.data?.message ||
                err?.message ||
                'Something went wrong while placing your order. Please try again.'
            );
        }

        setIsPlacing(false);
    };

    return (
        <motion.section
            className="min-h-screen lg:pt-40 pb-20 bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <div className="w-[92%] sm:w-[88%] md:w-[85%] lg:w-[80%] mx-auto">

                {/* Header + steps */}
                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex items-center gap-3 mb-5">
                        <CreditCard className="w-4 h-4 text-zinc-400" />

                        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light">
                            Checkout · Payment
                        </p>
                    </div>

                    <ol className="flex items-center gap-2 sm:gap-3 text-[10px] uppercase tracking-[0.2em] font-light">
                        {STEPS.map((label, i) => {
                            const done = i === 0;
                            const current = i === 1;

                            return (
                                <React.Fragment key={label}>
                                    {i > 0 && (
                                        <span
                                            className={`h-px w-6 sm:w-12 ${done || current
                                                    ? 'bg-zinc-900'
                                                    : 'bg-zinc-200'
                                                }`}
                                        />
                                    )}

                                    <li className="flex items-center gap-2">
                                        <span
                                            className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] ${done
                                                    ? 'bg-zinc-900 text-white'
                                                    : current
                                                        ? 'border border-zinc-900 text-zinc-900'
                                                        : 'border border-zinc-200 text-zinc-300'
                                                }`}
                                        >
                                            {done
                                                ? <Check className="w-3 h-3" />
                                                : i + 1}
                                        </span>

                                        <span
                                            className={
                                                current
                                                    ? 'text-zinc-900'
                                                    : done
                                                        ? 'text-zinc-600'
                                                        : 'text-zinc-300'
                                            }
                                        >
                                            {label}
                                        </span>
                                    </li>
                                </React.Fragment>
                            );
                        })}
                    </ol>
                </motion.div>

                {/* Loading skeleton */}
                {!ready && (
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 animate-pulse">
                        <div className="w-full lg:flex-1 h-96 bg-zinc-100" />
                        <div className="w-full lg:w-[340px] xl:w-[380px] h-96 bg-zinc-100" />
                    </div>
                )}

                {/* Empty cart */}
                {cartEmpty && (
                    <div className="py-16 sm:py-20 flex flex-col items-center text-center border border-zinc-100">
                        <p className="text-xs uppercase tracking-[0.2em] font-light text-zinc-600 mb-1">
                            Your bag is empty
                        </p>

                        <p className="text-[11px] font-light text-zinc-400 max-w-xs mb-6">
                            Add something to your bag to continue to payment.
                        </p>

                        <Link
                            href="/"
                            className="px-6 py-3 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors"
                        >
                            Continue Browsing
                        </Link>
                    </div>
                )}

                {/* Checkout content */}
                {ready && !cartEmpty && (
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">

                        {/* LEFT: delivery + payment */}
                        <div className="w-full lg:flex-1 space-y-10">

                            {/* Delivery address */}
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light mb-1.5">
                                    Step 1
                                </p>

                                <div className="flex items-baseline justify-between">
                                    <h2 className="text-base sm:text-lg font-light uppercase tracking-[0.15em] text-zinc-800">
                                        Delivering To
                                    </h2>

                                    <Link
                                        href="/checkout"
                                        className="text-[10px] uppercase tracking-widest text-zinc-500 underline hover:text-zinc-900"
                                    >
                                        Change
                                    </Link>
                                </div>

                                <div className="flex items-center gap-2 mt-3 mb-5">
                                    <div className="w-8 h-px bg-zinc-200" />
                                    <div className="w-2 h-px bg-zinc-300" />
                                </div>

                                {address ? (
                                    <div className="flex items-start gap-4 border border-zinc-100 bg-zinc-50/50 p-4 sm:p-5">
                                        <span className="w-9 h-9 bg-zinc-900 text-white flex items-center justify-center shrink-0">
                                            <MapPin className="w-4 h-4" />
                                        </span>

                                        <div className="min-w-0 text-xs font-light text-zinc-600 tracking-wide leading-relaxed">
                                            <p className="text-zinc-900 uppercase tracking-[0.12em] font-normal">
                                                {address.fullName}
                                            </p>

                                            <p className="tabular-nums">
                                                {address.phoneNumber}
                                            </p>

                                            <p>
                                                {address.address}, {address.district}
                                            </p>

                                            {address.additionalInstruction && (
                                                <p className="text-zinc-400 mt-1">
                                                    Note: {address.additionalInstruction}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="border border-dashed border-zinc-300 p-5 text-center">
                                        <p className="text-[11px] font-light text-zinc-500 mb-3">
                                            No delivery address selected yet.
                                        </p>

                                        <Link
                                            href="/checkout"
                                            className="inline-block px-5 py-2.5 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-light hover:bg-zinc-800 transition-colors"
                                        >
                                            Add address
                                        </Link>
                                    </div>
                                )}
                            </div>

                            <PaymentMethodSection
                                details={details}
                                errors={errors}
                                amount={total}
                                onChange={handleChange}
                            />
                        </div>

                        {/* RIGHT: order details + bill */}
                        <div className="w-full lg:w-[340px] xl:w-[380px] lg:sticky lg:top-44">
                            <PaymentSummary
                                items={items}
                                count={count}
                                subtotal={subtotal}
                                shipping={shipping}
                                total={total}
                                method={details.method}
                                isPlacing={isPlacing}
                                disabled={!address || profileLoading}
                                errorMessage={errorMessage}
                                onDismissError={() => setErrorMessage(null)}
                                onPlaceOrder={placeOrder}
                            />
                        </div>
                    </div>
                )}
            </div>

            <EmailCaptureModal
                isOpen={authModalOpen}
                onClose={() => {
                    setAuthModalOpen(false);
                    refetchProfile();
                }}
            />
        </motion.section>
    );
}
