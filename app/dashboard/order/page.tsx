'use client'

import { IoSearch } from 'react-icons/io5';
import { BsBoxSeam } from 'react-icons/bs';
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import moment from 'moment';
import { getCookie } from "cookies-next/client";
 
import { motion, AnimatePresence } from 'motion/react';
import { useGetOrderQuery } from '@/redux/features/order/orderApi';
import { useGetMyProfileQuery } from '@/redux/features/auth/authApi';

const page = () => {
    const router = useRouter()
    const token = getCookie('accessToken')
    const { data } = useGetMyProfileQuery({})
    const { data: orderData } = useGetOrderQuery({})

    if (data?.message === 'jwt expired') {
        toast.error('login expired')
        router.push('/auth/sign-in')
    }

    const isEmpty = !orderData || orderData?.data?.length === 0;

    const paymentBadge = (status: string) =>
        status === 'unpaid' ? 'text-red-400' : 'text-green-600';

    const orderBadge = (status: string) =>
        status === 'pending'
            ? 'text-amber-500'
            : status === 'confirmed'
            ? 'text-blue-500'
            : 'text-green-600';

    return (
        <motion.section
            className='min-h-screen pb-20'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <div>

                {/* ── Header ── */}
                <motion.div
                    className='mb-6'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className='flex items-center gap-3 mb-3'>
                        <BsBoxSeam className='w-4 h-4 text-zinc-400' />
                        <p className='text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light'>
                            Last 90 Days
                        </p>
                    </div>
                    <h1 className='text-xl md:text-2xl uppercase tracking-[0.2em] font-light text-zinc-800'>
                        My Orders
                    </h1>
                    <div className='flex items-center gap-2 mt-3'>
                        <div className='w-8 h-px bg-zinc-200' />
                        <div className='w-2 h-px bg-zinc-400' />
                    </div>
                    {!isEmpty && (
                        <p className='text-[11px] font-light text-zinc-400 tracking-widest mt-3 uppercase'>
                            {orderData?.data?.length} {orderData?.data?.length === 1 ? 'order' : 'orders'} found
                        </p>
                    )}
                </motion.div>

                {/* ── Search ── */}
                <motion.div
                    className="flex justify-end mb-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <div className="relative md:w-[28%] w-[70%]">
                        <input
                            className="w-full border-b border-zinc-200 py-2 pl-0 pr-7 text-[11px] tracking-[0.1em] text-zinc-600 placeholder:text-zinc-300 placeholder:tracking-widest outline-none focus:border-zinc-600 bg-transparent transition-colors duration-200"
                            placeholder="SEARCH BY ORDER ID"
                        />
                        <IoSearch className="absolute top-2.5 right-0 text-zinc-300 w-3.5 h-3.5" />
                    </div>
                </motion.div>

                {/* ── Empty State ── */}
                <AnimatePresence>
                    {isEmpty && (
                        <motion.div
                            className='flex flex-col items-center justify-center py-28 gap-5'
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <BsBoxSeam className='w-10 h-10 text-zinc-200' />
                            <p className='text-[11px] uppercase tracking-[0.3em] text-zinc-400 font-light text-center'>
                                No orders found
                            </p>
                            <p className='text-xs font-light text-zinc-400 tracking-wide'>
                                You haven&apos;t placed any orders in the last 90 days.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Orders ── */}
                {!isEmpty && (
                    <motion.div
                        className="w-full"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >

                        {/* ── DESKTOP TABLE ── */}
                        <div className="hidden md:block overflow-x-auto mt-16">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className='border-b border-zinc-100'>
                                        {['Order ID', 'Amount', 'Payment', 'Status', 'Items', 'Date'].map((h) => (
                                            <th
                                                key={h}
                                                className="pb-3 pr-6 text-[9px] uppercase tracking-[0.25em] text-zinc-400 font-light whitespace-nowrap"
                                            >
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-100">
                                    <AnimatePresence mode='popLayout'>
                                        {orderData?.data?.map((v: any, i: number) => (
                                            <motion.tr
                                                key={v?._id}
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, x: -16 }}
                                                transition={{ delay: i * 0.05, duration: 0.35, ease: 'easeOut' }}
                                                className="group hover:bg-zinc-50 transition-colors duration-150"
                                            >
                                                <td className="py-4 pr-6 text-[11px] tracking-[0.08em] text-zinc-700 font-light whitespace-nowrap">
                                                    {v?.orderId}
                                                </td>
                                                <td className="py-4 pr-6 text-[11px] tracking-wide text-zinc-600 font-light whitespace-nowrap">
                                                    ৳ {v?.totalAmount}
                                                </td>
                                                <td className="py-4 pr-6 whitespace-nowrap">
                                                    <span className={`text-[9px] uppercase tracking-[0.2em] font-light ${paymentBadge(v?.paymentStatus)}`}>
                                                        {v?.paymentStatus}
                                                    </span>
                                                </td>
                                                <td className="py-4 pr-6 whitespace-nowrap">
                                                    <span className={`text-[9px] uppercase tracking-[0.2em] font-light ${orderBadge(v?.orderStatus)}`}>
                                                        {v?.orderStatus}
                                                    </span>
                                                </td>
                                                <td className="py-4 pr-6 text-[11px] text-zinc-500 font-light text-center">
                                                    {v?.totalItems}
                                                </td>
                                                <td className="py-4 text-[11px] tracking-wide text-zinc-400 font-light whitespace-nowrap">
                                                    {moment(v?.createdAt).format('DD / MM / YYYY')}
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>

                        {/* ── MOBILE CARDS ── */}
                        <div className="md:hidden border-t border-zinc-100 space-y-0">
                            <AnimatePresence mode='popLayout'>
                                {orderData?.data?.map((v: any, i: number) => (
                                    <motion.div
                                        key={v?._id}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -16 }}
                                        transition={{ delay: i * 0.05, duration: 0.35, ease: 'easeOut' }}
                                        className="border-b border-zinc-100 py-5 flex flex-col gap-3"
                                    >
                                        {/* Top row: Order ID + Date */}
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-300 font-light mb-1">Order ID</p>
                                                <p className="text-[11px] tracking-[0.08em] text-zinc-700 font-light">{v?.orderId}</p>
                                            </div>
                                            <p className="text-[10px] tracking-wide text-zinc-400 font-light">
                                                {moment(v?.createdAt).format('DD / MM / YYYY')}
                                            </p>
                                        </div>

                                        {/* Bottom row: Amount + Items + Payment + Status */}
                                        <div className="flex items-center flex-wrap gap-x-6 gap-y-3">
                                            <div>
                                                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-300 font-light mb-1">Amount</p>
                                                <p className="text-[11px] text-zinc-600 font-light">৳ {v?.totalAmount}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-300 font-light mb-1">Items</p>
                                                <p className="text-[11px] text-zinc-500 font-light">{v?.totalItems}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-300 font-light mb-1">Payment</p>
                                                <span className={`text-[9px] uppercase tracking-[0.2em] font-light ${paymentBadge(v?.paymentStatus)}`}>
                                                    {v?.paymentStatus}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-300 font-light mb-1">Status</p>
                                                <span className={`text-[9px] uppercase tracking-[0.2em] font-light ${orderBadge(v?.orderStatus)}`}>
                                                    {v?.orderStatus}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Footer note */}
                        
                            <p className='text-[9px] uppercase tracking-[0.25em] text-zinc-300 font-light text-center mt-6'>
                                Showing orders from the last 90 days
                            </p>
                        

                    </motion.div>
                )}

            </div>
        </motion.section>
    );
};

export default page;