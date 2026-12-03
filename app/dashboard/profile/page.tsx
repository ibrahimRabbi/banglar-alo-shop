'use client'

import { motion } from 'motion/react';
import { useGetMyProfileQuery } from '@/redux/features/auth/authApi';
import { BsPerson } from 'react-icons/bs';
import Image from 'next/image';

const Profile = () => {
    const { data: user } = useGetMyProfileQuery({})
    const u = user?.data

    const fields = [
        { label: 'Username',  value: u?.userName,                                    action: null     },
        { label: 'Email',     value: u?.email,                                       action: null     },
        { label: 'Password',  value: '••••••••••••••••',                              action: null     },
        { label: 'Role',      value: u?.role ? u.role.charAt(0).toUpperCase() + u.role.slice(1) : '', action: null },
        { label: 'Verified',  value: u?.isEmailVerified ? 'Email Verified' : 'Not Verified', action: null },
        { label: 'Member Since', value: u?.createdAt ? new Date(u.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : '', action: null },
    ]

    return (
        <motion.section
            className='my-7 lg:mt-0'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >

            {/* ── Title ── */}
            <motion.div
                className='mb-10'
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className='flex items-center gap-3 mb-3'>
                    <BsPerson className='w-4 h-4 text-zinc-400' />
                    <p className='text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-light'>
                        Account
                    </p>
                </div>
                <h1 className='text-xl md:text-2xl uppercase tracking-[0.2em] font-light text-zinc-800'>
                    My Profile
                </h1>
                <div className='flex items-center gap-2 mt-3'>
                    <div className='w-8 h-px bg-zinc-200' />
                    <div className='w-2 h-px bg-zinc-400' />
                </div>
                <p className='text-[11px] font-light text-zinc-400 tracking-widest mt-3 uppercase'>
                    Manage your details
                </p>
            </motion.div>

            {/* ── Avatar ── */}
            <motion.div
                className='flex flex-col items-center mb-12'
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <div className='relative'>
                    <div className='w-20 h-20 rounded-full overflow-hidden ring-1 ring-zinc-200'>
                        {u?.profileImage ? (
                            <Image
                                src={u.profileImage}
                                alt="Avatar"
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className='w-full h-full bg-zinc-100 flex items-center justify-center'>
                                <BsPerson className='w-8 h-8 text-zinc-300' />
                            </div>
                        )}
                    </div>
                    <div className='absolute -inset-1.5 rounded-full border border-dashed border-zinc-200 pointer-events-none' />
                </div>

                <h3 className='mt-5 text-sm font-light tracking-[0.15em] uppercase text-zinc-700'>
                    {u?.userName}
                </h3>
                <p className='text-[10px] tracking-widest text-zinc-400 font-light mt-1'>
                    {u?.email}
                </p>

                {/* ── Active badge ── */}
                {u?.isActive && (
                    <div className='flex items-center gap-1.5 mt-2'>
                        <span className='w-1.5 h-1.5 rounded-full bg-green-400 inline-block' />
                        <p className='text-[9px] uppercase tracking-[0.25em] text-zinc-400 font-light'>Active</p>
                    </div>
                )}
            </motion.div>

            {/* ── Divider ── */}
            <div className='flex items-center gap-3 mb-8'>
                <div className='flex-1 h-px bg-zinc-100' />
                <p className='text-[9px] uppercase tracking-[0.3em] text-zinc-300 font-light'>Details</p>
                <div className='flex-1 h-px bg-zinc-100' />
            </div>

            {/* ── Fields ── */}
            <motion.div
                className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8'
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                {fields.map((field, i) => (
                    <motion.div
                        key={field.label}
                        className='group border-b border-zinc-100 pb-4'
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.06, duration: 0.35 }}
                    >
                        <div className='flex items-center gap-2 mb-1.5'>
                            <p className='text-[9px] uppercase tracking-[0.25em] text-zinc-400 font-light'>
                                {field.label}
                            </p>
                            {field.action && (
                                <>
                                    <span className='w-px h-2.5 bg-zinc-200' />
                                    <button className='text-[9px] uppercase tracking-[0.2em] text-zinc-400 font-light hover:text-zinc-700 transition-colors duration-200'>
                                        {field.action}
                                    </button>
                                </>
                            )}
                        </div>
                        <p className={`text-xs font-light tracking-wide ${
                            field.value ? 'text-zinc-600' : 'text-zinc-300 italic'
                        }`}>
                            {field.value || 'Not provided'}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

            {/* ── Edit Button ── */}
            <motion.div
                className='mt-14 flex justify-center'
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
            >
                <button className='lg:w-1/2 w-full py-3 border border-zinc-800 text-[10px] uppercase tracking-[0.3em] font-light text-zinc-800 hover:bg-zinc-800 hover:text-white transition-all duration-300'>
                    Edit Profile
                </button>
            </motion.div>

        </motion.section>
    );
};

export default Profile;