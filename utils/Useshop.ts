'use client';
import { useCallback, useSyncExternalStore } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Category, DepartmentType, Product } from '@/types';
import { DEPARTMENTS } from '@/data/storeContent';
import { cartStore, summarizeCart } from '@/utils/Cartservice';
import { wishlistStore } from '@/utils/WishList';
import { authStore } from '@/utils/auth';
import { getPanel, setPanel, subscribePanels, UiPanel } from '@/utils/Uipanal';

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

const VALID = new Set<string>(DEPARTMENTS.map((d) => d.key));

/** useSearchParams use kore, tai ei hook-wala component Suspense-er bhitore rakho. */
export const useDepartment = (): DepartmentType => {
    const v = useSearchParams()?.get('department');
    return v && VALID.has(v) ? (v as Category) : 'all';
};

export const useSetDepartment = () => {
     
    const router = useRouter();
    return useCallback(
        (dept:any) => {
            const qs = dept === 'all' ? '' : `/products?demography=${dept?.demography}&category=${dept?.key}`;
            router.push(`${qs}`);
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
    return useCallback((p: Pick<Product, 'slug'>) => router.push(`/details?slug=${encodeURIComponent(p.slug)}`), [router]);
};

/** Drawer/modal-er open state: const [open, setOpen] = useUiPanel('cart') */
export const useUiPanel = (name: UiPanel) => {
    const open = useSyncExternalStore(subscribePanels, () => getPanel(name), () => false);
    const setOpen = useCallback((v: boolean) => setPanel(name, v), [name]);
    return [open, setOpen] as const;
};