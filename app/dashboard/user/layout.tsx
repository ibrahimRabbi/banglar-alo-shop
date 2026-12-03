'use client'
import Link from 'next/link';
import { ReactNode, useState, useEffect } from 'react';
import { Home, User, ShoppingBag, MapPin, LogOut, X, Menu } from 'lucide-react';
import { deleteCookie } from 'cookies-next/client';
import { useRouter, usePathname } from 'next/navigation';
 
import { motion, AnimatePresence } from 'motion/react';
import { useGetMyProfileQuery } from '@/src/redux/features/auth/authApi';

const NAV_ITEMS = [
    { label: 'Home',             href: '/',                          icon: Home },
    { label: 'My Account',       href: '/dashboard/profile',    icon: User },
    { label: 'Orders',           href: '/dashboard/order',      icon: ShoppingBag },
    { label: 'Delivery Address', href: '/dashboard/address',    icon: MapPin },
];

const Layout = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const { refetch, data: user } = useGetMyProfileQuery({});
    const [drawerOpen, setDrawerOpen] = useState(false);

    // Close drawer on route change
    useEffect(() => { setDrawerOpen(false); }, [pathname]);

    // Lock body scroll when drawer open
    useEffect(() => {
        document.body.style.overflow = drawerOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [drawerOpen]);

    const logoutHandler = () => {
        deleteCookie('accessToken');
        refetch();
        router.push('/');
    };

    const Sidebar = () => (
        <aside className='flex flex-col h-full bg-white w-[260px] border-r border-zinc-100 px-6 py-8'>

            {/* Logo */}
            <Link
                href='/'
                className='text-base font-light tracking-[0.25em] uppercase text-zinc-800 mb-10 inline-block'
            >
                G R A V <span className='text-green-600'>I</span> O N É
            </Link>

            {/* User info */}
            {user?.data && (
                <div className='mb-8 pb-6 border-b border-zinc-100'>
                    <p className='text-[9px] uppercase tracking-[0.3em] font-light text-zinc-400 mb-1'>
                        Signed in as
                    </p>
                    <p className='text-[11px] font-light text-zinc-700 tracking-wide truncate'>
                        {user?.data?.email}
                    </p>
                </div>
            )}

            {/* Nav links */}
            <nav className='flex-1 space-y-0.5'>
                {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
                    const isActive = pathname === href;
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`
                                flex items-center gap-3 px-3 py-3
                                text-[10px] uppercase tracking-[0.2em] font-light
                                transition-all duration-200
                                ${isActive
                                    ? 'text-zinc-900 bg-zinc-50 border-l-2 border-zinc-800'
                                    : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 border-l-2 border-transparent'
                                }
                            `}
                        >
                            <Icon className='w-4 h-4 flex-shrink-0' />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className='pt-6 border-t border-zinc-100'>
                <button
                    onClick={logoutHandler}
                    className='
                        flex items-center gap-3 px-3 py-3 w-full
                        text-[10px] uppercase tracking-[0.2em] font-light
                        text-zinc-400 hover:text-zinc-900
                        transition-colors duration-200
                        cursor-pointer
                    '
                >
                    <LogOut className='w-4 h-4 flex-shrink-0' />
                    Logout
                </button>
            </div>
        </aside>
    );

    return (
        <div className='min-h-screen bg-white flex'>

            {/* ── Desktop sidebar ── */}
            <div className='hidden lg:flex flex-shrink-0 sticky top-0 h-screen'>
                <Sidebar />
            </div>

            {/* ── Mobile backdrop ── */}
            <AnimatePresence>
                {drawerOpen && (
                    <motion.div
                        className='fixed inset-0 bg-black/20 z-[60] lg:hidden'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setDrawerOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* ── Mobile drawer ── */}
            <AnimatePresence>
                {drawerOpen && (
                    <motion.div
                        className='fixed top-0 left-0 h-full z-[70] lg:hidden shadow-xl'
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        <div className='relative h-full'>
                            <Sidebar />
                            <button
                                onClick={() => setDrawerOpen(false)}
                                className='absolute top-4 right-4 text-zinc-400 hover:text-zinc-800 transition-colors duration-200'
                                aria-label='Close menu'
                            >
                                <X className='w-4 h-4' />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Main content ── */}
            <div className='flex-1 min-w-0'>

                {/* Mobile topbar */}
                <div className='lg:hidden flex items-center justify-between px-5 py-4 border-b border-zinc-100 sticky top-0 bg-white z-40'>
                    <Link
                        href='/'
                        className='text-sm font-light tracking-[0.25em] uppercase text-zinc-800'
                    >
                        G R A V <span className='text-green-600'>I</span> O N É
                    </Link>
                    <button
                        onClick={() => setDrawerOpen(true)}
                        className='text-zinc-500 hover:text-zinc-900 transition-colors duration-200'
                        aria-label='Open menu'
                    >
                        <Menu className='w-5 h-5' />
                    </button>
                </div>

                {/* Page content */}
                <main className='w-[80%] sm:w-[88%] ml-12 py-8 sm:py-10 lg:py-12'>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;