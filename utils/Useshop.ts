'use client';
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Category, DepartmentType, Product } from '@/types';
import { DEPARTMENTS } from '@/data/storeContent';
import { summarizeCart, cartStore } from './Cartservice';
import { wishlistStore } from './WishList';
import { authStore } from './auth';
import { setPanel, subscribePanel, UiPanel } from './Uipanal';

// Prottek hook nijer data-r source theke porhe. Kono shared Context/Provider nai.

export const useCart = () => {
    const items = useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.getServerSnapshot);
    return { items, ...summarizeCart(items) };
};

export const useWishlist = () =>
    useSyncExternalStore(wishlistStore.subscribe, wishlistStore.get, wishlistStore.getServerSnapshot);

export const useAuth = () => {
    const email = useSyncExternalStore(authStore.subscribe, authStore.get, authStore.getServerSnapshot);
    return { email, isLoggedIn: !!email };
};

// Selected department URL-e thake: /?department=grocery  (shared state lage na, link share kora jay)
const VALID = new Set<string>(DEPARTMENTS.map((d:any) => d.key));

/** NOTE: useSearchParams use kore, tai ei hook-wala component Suspense-er bhitore rakho. */
export const useDepartment = (): DepartmentType => {
    const v = useSearchParams()?.get('department');
    return v && VALID.has(v) ? (v as Category) : 'all';
};

export const useSetDepartment = () => {
    const router = useRouter();
    return useCallback(
        (dept: DepartmentType) => {
            const qs = dept === 'all' ? '' : `?department=${dept}`;
            router.push(`/${qs}#catalog-section`);
        },
        [router]
    );
};

export const useGoHome = () => {
    const router = useRouter();
    return useCallback(() => router.push('/'), [router]);
};

export const useViewProduct = () => {
    const router = useRouter();
    return useCallback((p: Pick<Product, 'slug'>) => router.push(`/details?slug=${p.slug}`), [router]);
};

/** Drawer/modal-er open state: const [open, setOpen] = useUiPanel('cart') */
export const useUiPanel = (name: UiPanel) => {
    const [open, setOpenState] = useState(false);
    useEffect(() => subscribePanel(name, setOpenState), [name]);
    const setOpen = useCallback((v: boolean) => setPanel(name, v), [name]);
    return [open, setOpen] as const;
};