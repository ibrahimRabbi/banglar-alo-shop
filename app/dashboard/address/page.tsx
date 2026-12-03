'use client'

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import { IoMdAdd } from "react-icons/io";
import { MdLocationOn } from "react-icons/md";
import { AddAddressModal } from "@/src/components/ui/addAddressModal";
import { useDeleteAddressMutation, useGetAddressQuery } from "@/src/redux/features/shipping-details/shippingApi";
import { Trash2 } from "lucide-react";

export type DeliverAddress = {
    _id: string
    fullName: string
    phoneNumber: string
    address: string
    district: string
    isSelect: boolean
}

const Page = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { data: detailsData, refetch: refetchAddress } = useGetAddressQuery({})
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [deleteAddress] = useDeleteAddressMutation();

    const isEmpty = !detailsData?.data || detailsData?.data.length === 0;

    const handleDeleteAddress = async (id: string) => {
        setDeletingId(id);
        try {
            const response = await deleteAddress(id).unwrap();
            if (response.success) {
                toast.success(response.message || 'Address deleted successfully');
                refetchAddress();
            }
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to delete address');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <motion.div
            className='min-h-screen pb-20'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <div>

                {/* ── Header ── */}
                <motion.div
                    className='mb-8'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className='flex items-center gap-3 mb-3'>
                        <MdLocationOn className='w-4 h-4 text-zinc-400' />
                        <p className='text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light'>
                            Saved Locations
                        </p>
                    </div>
                    <h1 className='text-xl md:text-2xl uppercase tracking-[0.2em] font-light text-zinc-800'>
                        My Addresses
                    </h1>
                    <div className='flex items-center gap-2 mt-3'>
                        <div className='w-8 h-px bg-zinc-200' />
                        <div className='w-2 h-px bg-zinc-400' />
                    </div>
                    {!isEmpty && (
                        <p className='text-[11px] font-light text-zinc-400 tracking-widest mt-3 uppercase'>
                            {detailsData?.data.length}{' '}
                            {detailsData?.data.length === 1 ? 'address' : 'addresses'} saved
                        </p>
                    )}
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
                            <MdLocationOn className='w-10 h-10 text-zinc-200' />
                            <p className='text-[11px] uppercase tracking-[0.3em] text-zinc-400 font-light text-center'>
                                No addresses saved
                            </p>
                            <p className='text-xs font-light text-zinc-400 tracking-wide'>
                                You haven&apos;t added any delivery addresses yet.
                            </p>
                            <button
                                onClick={() => setIsOpen(true)}
                                className='mt-2 flex items-center gap-1.5 text-[10px] cursor-pointer uppercase tracking-[0.25em] font-light text-zinc-500 border-b border-zinc-300 pb-0.5 hover:text-zinc-800 hover:border-zinc-700 transition-colors duration-200'
                            >
                                <IoMdAdd className='text-sm' /> Add New Address
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Address List ── */}
                {!isEmpty && (
                    <>
                        <div className='border-t border-zinc-100'>
                            <AnimatePresence mode='popLayout'>
                                {detailsData?.data?.map((addr: DeliverAddress, i: number) => (
                                    <motion.div
                                        key={addr._id}
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.97 }}
                                        transition={{ duration: 0.25, delay: i * 0.05 }}
                                        className='flex items-center gap-4 p-4 sm:p-5 border-b border-zinc-100 group hover:bg-zinc-50 transition-colors duration-150'
                                    >
                                        {/* Location dot */}
                                        <MdLocationOn className='w-4 h-4 text-zinc-300 flex-shrink-0' />

                                        {/* Address info */}
                                        <div className='flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-2'>
                                            <span className='text-[11px] uppercase tracking-[0.15em] font-light text-zinc-800'>
                                                {addr.fullName}
                                            </span>
                                            <span className='text-[11px] font-light text-zinc-500 tracking-wide'>
                                                {addr.phoneNumber}
                                            </span>
                                            <span className='text-[11px] font-light text-zinc-500 tracking-wide truncate'>
                                                {addr.address}, {addr.district}
                                            </span>
                                        </div>

                                        {/* Delete button */}
                                        <button
                                            onClick={() => handleDeleteAddress(addr._id)}
                                            disabled={deletingId === addr._id}
                                            className='flex-shrink-0 w-7 h-7 flex items-center justify-center text-zinc-300 hover:text-zinc-700 transition-all duration-200 disabled:cursor-not-allowed cursor-pointer'
                                            aria-label='Delete address'>
                                            <AnimatePresence mode='wait'>
                                                {deletingId === addr._id ? (
                                                    <motion.div key='loader'
                                                        initial={{ opacity: 0, scale: 0.5 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0.5 }}
                                                        className='relative h-4 w-4'>
                                                        <span className='absolute inset-0 rounded-full border border-zinc-200' />
                                                        <span className='absolute inset-0 rounded-full border border-transparent border-t-zinc-600 animate-spin' />
                                                    </motion.div>
                                                ) : (
                                                    <motion.div
                                                        key='icon'
                                                        initial={{ opacity: 0, scale: 0.5 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0.5 }}
                                                    >
                                                        <Trash2 className='w-3.5 h-3.5' />
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* ── Add New Address ── */}
                        <div className='mt-8'>
                            <button
                                onClick={() => setIsOpen(true)}
                                className='flex items-center gap-1.5 text-[10px] cursor-pointer uppercase tracking-[0.25em] font-light text-zinc-400 border-b border-zinc-200 pb-px hover:text-zinc-800 hover:border-zinc-700 transition-all duration-200'
                            >
                                <IoMdAdd className='text-sm' /> Add New Address
                            </button>
                        </div>
                    </>
                )}

                <AddAddressModal isLoggedIn={true} isOpen={isOpen} setIsOpen={setIsOpen} />
            </div>
        </motion.div>
    )
}

export default Page;