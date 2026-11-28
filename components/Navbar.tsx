'use client';
import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Search, Heart, User, ChevronDown, ChevronRight, X, Sparkles, Store, ArrowUpRight } from 'lucide-react';
import { BsHandbag } from 'react-icons/bs';
import { HiOutlineBars3BottomLeft } from 'react-icons/hi2';
import { DEPARTMENTS, PRODUCTS_ROUTE } from '@/data/storeContent';
import { useAuth, useCart, useGoHome, useWishlist } from '@/utils/Useshop';
import { logoutUser } from '@/utils/auth';
import { openPanel } from '@/utils/Uipanal';

/* ═════════════ MENU DATA (from DEPARTMENTS) ═════════════
   DEPARTMENTS is built from CATEGORY_SECTIONS (+ meta), so every section is a menu item:
     Women's      → /products?demography=womens
     Grocery      → /products?demography=general&category=grocery
     Sports       → /products?demography=mens&category=sports-fitness
*/

interface NavItem {
  key: string;
  label: string;
  demography: string;
  category?: string;
  count?: number;
}

const NAV_ITEMS: NavItem[] = DEPARTMENTS.map((d) => ({
  key: d.key,
  label: d.label,
  demography: d.demography,
  category: d.categories?.[0], // each department here has a single category
  count: (d as { count?: number }).count, // shown only if your DEPARTMENT_META has a count
}));

const itemHref = (item: NavItem) => {
  const p = new URLSearchParams({ demography: item.demography });
  if (item.category) p.set('category', item.category);
  return `${PRODUCTS_ROUTE}?${p.toString()}`;
};

const scrollToDeals = () =>
  document.getElementById('mega-offers-section')?.scrollIntoView({ behavior: 'smooth' });

/* ═════════════ NAVBAR ═════════════ */

const NavbarInner: React.FC = () => {
  const { count: cartCount } = useCart();
  const wishlistCount = useWishlist().length;
  const { email: userEmail, isLoggedIn } = useAuth();
  const onGoHome = useGoHome();
  const onOpenCart = () => openPanel('cart');
  const onOpenSearch = () => openPanel('search');
  const onOpenSignIn = () => openPanel('signin');
  const onLogout = logoutUser;
  const onViewDeals = scrollToDeals;

  const pathname = usePathname();
  const sp = useSearchParams();
  const activeDemography = sp?.get('demography') ?? null;
  const activeCategory = sp?.get('category') ?? null;
  const onProductsPage = pathname === PRODUCTS_ROUTE;
  const onSavedPage = pathname === '/saved';

  const announcement = 'MULTI-DEPARTMENT STOREFRONT · CASH ON DELIVERY & FREE SHIPPING OVER ৳ 3,000';

  const navItems = NAV_ITEMS;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [allDeptsOpen, setAllDeptsOpen] = useState(false);

  // An item is active when the URL matches its demography (and its category, if it has one).
  // A plain "Men's" item is NOT active while a more specific section of the same demography
  // (e.g. Sports → mens + sports-fitness) owns the current category.
  const categoryClaimed = DEPARTMENTS.some(
    (sec) => sec.demography === activeDemography && !!activeCategory && !!sec.categories?.includes(activeCategory)
  );
  const isActive = (item: NavItem) =>
    onProductsPage &&
    activeDemography === item.demography &&
    (item.category ? activeCategory === item.category : !categoryClaimed);

  const allActive = onProductsPage && !activeDemography && !activeCategory;

  const closeMenus = () => {
    setMobileOpen(false);
    setAllDeptsOpen(false);
  };

  const linkClass = (active: boolean) =>
    `px-2 2xl:px-3 py-1 items-center whitespace-nowrap shrink-0 hover:text-zinc-950 transition-colors cursor-pointer ${active ? 'text-zinc-950 font-medium underline underline-offset-4' : 'text-zinc-600'
    }`;

  return (
    <>
      <header className="fixed w-full z-[100] top-0 left-0 bg-white border-b border-zinc-200 transition-all duration-300 shadow-xs">
        {/* Announcement bar */}
        <div className="bg-zinc-950 text-white text-[10px] uppercase tracking-[0.25em] font-light py-1 px-4 text-center">
          <span>{announcement}</span>
        </div>

        {/* Primary row */}
        <div className="w-[94%] sm:w-[92%] mx-auto flex items-center justify-between h-14 sm:h-16 gap-3 sm:gap-6">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 -ml-1 text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open departments menu"
            >
              <HiOutlineBars3BottomLeft size={24} />
            </button>

            <button onClick={onGoHome} className="group text-left focus:outline-none cursor-pointer" aria-label="BAIT Home">
              <h1 className="text-lg sm:text-2xl font-medium tracking-[0.28em] uppercase select-none whitespace-nowrap text-green-700">
                BANGLAR ALO <span className="text-red-600">SHOP</span>
              </h1>
            </button>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-3.5 sm:gap-6">
            <button onClick={onOpenSearch} className="md:hidden text-zinc-700 hover:text-zinc-950 p-1 cursor-pointer" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>

            {/* Become a Seller */}
            <Link
              href="/create-seller"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.16em] font-light hover:bg-zinc-700 transition-colors"
            >
              <Store className="w-3.5 h-3.5" />
              <span>Become a Seller</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400" />
            </Link>

            {/* Account */}
            <div className="relative">
              <button
                onClick={() => (isLoggedIn ? setUserDropdownOpen((o) => !o) : onOpenSignIn())}
                className="flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950 p-1 cursor-pointer"
                aria-label="Account"
              >
                <User className="w-5 h-5 stroke-[1.5]" />
                <span className="hidden xl:inline text-xs font-light text-zinc-800">
                  {isLoggedIn ? userEmail?.split('@')[0] || 'Account' : 'Sign In'}
                </span>
                <ChevronDown className="w-3 h-3 text-zinc-400 hidden xl:inline" />
              </button>

              {userDropdownOpen && isLoggedIn && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-zinc-200 shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-zinc-100">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-widest">Signed in as</p>
                    <p className="text-xs font-light text-zinc-800 truncate">{userEmail}</p>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-light uppercase tracking-wider text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Search trigger */}
            <div className="flex-1 max-w-xl hidden md:block">
              <div onClick={onOpenSearch}>
                <Search className="w-5 h-5 cursor-pointer text-zinc-700 group-hover:text-zinc-900" />
              </div>
            </div>

            {/* Wishlist */}
            <Link href="/saved" className="relative text-zinc-700 hover:text-zinc-950 p-1 cursor-pointer" aria-label="Saved items">
              <Heart className={`w-5 h-5 stroke-[1.5] transition-colors ${onSavedPage ? 'fill-zinc-900 text-zinc-900' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-zinc-900 text-white text-[9px] font-light flex items-center justify-center rounded-full tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button onClick={onOpenCart} className="relative text-zinc-700 hover:text-zinc-950 p-1 cursor-pointer" aria-label="Shopping Bag">
              <BsHandbag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-zinc-900 text-white text-[9px] font-light flex items-center justify-center rounded-full tabular-nums">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Secondary department bar (desktop) */}
        <div className="hidden lg:block bg-zinc-100/80 border-t border-zinc-200 text-zinc-700">
          <div className="w-[94%] sm:w-[92%] mx-auto flex items-center justify-between h-9 text-[11px] uppercase tracking-wider font-light">
            <div className="flex items-center gap-1 min-w-0 flex-1 flex-nowrap">
              <div className="relative">
                <button
                  onClick={() => setAllDeptsOpen((o) => !o)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 whitespace-nowrap shrink-0 hover:bg-zinc-200 transition-colors cursor-pointer font-medium ${allDeptsOpen ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-900'
                    }`}
                >
                  <HiOutlineBars3BottomLeft size={16} />
                  <span>All Departments</span>
                  <ChevronDown className="w-3 h-3 text-zinc-500" />
                </button>

                {allDeptsOpen && (
                  <div className="absolute top-full left-0 mt-0.5 w-60 bg-white border border-zinc-200 shadow-xl py-2 z-50">
                    {navItems.map((item) => (
                      <Link
                        key={item.key}
                        href={itemHref(item)}
                        onClick={closeMenus}
                        className={`w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-light hover:bg-zinc-50 transition-colors flex items-center justify-between ${isActive(item) ? 'bg-zinc-100 text-zinc-950 font-normal' : 'text-zinc-600'
                          }`}
                      >
                        <span>{item.label}</span>
                        {item.count !== undefined && (
                          <span className="text-[10px] text-zinc-400 font-mono">({item.count})</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <Link href={PRODUCTS_ROUTE} onClick={closeMenus} className={`inline-flex ${linkClass(allActive)}`}>
                  All
                </Link>

                {navItems.map((item, i) => (
                  <Link
                    key={item.key}
                    href={itemHref(item)}
                    onClick={closeMenus}
                    className={`${i < 5 ? 'inline-flex' : 'hidden xl:inline-flex'
                      } ${linkClass(isActive(item))}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <button onClick={onViewDeals} className="flex items-center gap-1.5 whitespace-nowrap shrink-0 ml-2 text-zinc-900 font-medium hover:text-black py-1 px-2 cursor-pointer">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mega Deals</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[110] lg:hidden transition-opacity" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[84vw] max-w-sm bg-white z-[120] shadow-2xl lg:hidden overflow-y-auto transition-transform duration-300 ease-out ${mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200 bg-zinc-50">
            <div>
              <span className="text-base font-light tracking-[0.3em] uppercase text-zinc-900">B A I T</span>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 mt-0.5">Departments & Catalog</p>
            </div>
            <button onClick={() => setMobileOpen(false)} className="p-1.5 text-zinc-400 hover:text-zinc-900 transition-colors" aria-label="Close menu">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-6 py-4 space-y-0 text-left">
            <button
              onClick={() => {
                setMobileOpen(false);
                onGoHome();
              }}
              className="w-full text-left py-3.5 text-xs uppercase tracking-[0.2em] font-light text-zinc-800 hover:text-zinc-950 border-b border-zinc-100 transition-colors flex items-center justify-between"
            >
              <span>Storefront Home</span>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            {navItems.map((item) => (
              <Link
                key={item.key}
                href={itemHref(item)}
                onClick={closeMenus}
                className={`w-full text-left py-3.5 text-xs uppercase tracking-[0.2em] font-light border-b border-zinc-100 transition-colors flex items-center justify-between ${isActive(item) ? 'text-zinc-950 font-medium' : 'text-zinc-600 hover:text-zinc-900'
                  }`}
              >
                <span>{item.label}</span>
                {item.count !== undefined ? (
                  <span className="text-[10px] text-zinc-400 font-mono">({item.count})</span>
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
                )}
              </Link>
            ))}

            <button
              onClick={() => {
                setMobileOpen(false);
                onViewDeals();
              }}
              className="w-full text-left py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-zinc-950 border-b border-zinc-100 transition-colors flex items-center justify-between mt-2"
            >
              <span>Mega Offers & Lightning Deals</span>
              <span className="text-[9px] bg-zinc-900 text-white px-2 py-0.5">UP TO 35% OFF</span>
            </button>
          </nav>

          <div className="px-6 py-5 border-t border-zinc-200 flex items-center justify-between bg-zinc-50">
            <button
              onClick={() => {
                setMobileOpen(false);
                if (isLoggedIn) onLogout();
                else onOpenSignIn();
              }}
              className="flex items-center gap-2 text-xs uppercase tracking-wider font-light text-zinc-600 hover:text-zinc-900"
            >
              <User className="w-4 h-4" />
              <span>{isLoggedIn ? 'Sign Out' : 'Account'}</span>
            </button>

            <Link
              href="/saved"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 text-xs uppercase tracking-wider font-light text-zinc-600 hover:text-zinc-900"
            >
              <Heart className="w-4 h-4" />
              <span>Saved ({wishlistCount})</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

const Navbar: React.FC = () => (
  <Suspense fallback={null}>
    <NavbarInner />
  </Suspense>
);

export default Navbar;