'use client';
import { useCallback, useSyncExternalStore } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { CatalogFilter, Department, DepartmentType, Product, SectionKey } from '@/types';
import { DEPARTMENTS, PRODUCTS_ROUTE, categoryHref } from '@/data/storeContent';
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

/** URL-er demography + category theke department key ber kore (na pele 'all') */
export const departmentFromParams = (demography?: string | null, category?: string | null): DepartmentType => {
    if (!demography) return 'all';
    const match = DEPARTMENTS.find(
        (d) => d.demography === demography && (!d.categories || (!!category && d.categories.includes(category)))
    );
    return match?.key ?? 'all';
};

/** Filter (section/category/sub/type) -> listing page URL */
export const filterHref = (f: CatalogFilter): string => {
    if (f.section === 'all') return PRODUCTS_ROUTE;
    const dept = DEPARTMENTS.find((d) => d.key === f.section);
    if (!dept) return PRODUCTS_ROUTE;
    // grocery/electronics-er moto ek-category section-e category auto dhora hoy
    const category = f.category ?? (dept.categories?.length === 1 ? dept.categories[0] : undefined);
    const subCategory = category ? f.subCategory : undefined;
    const type = subCategory ? f.type : undefined;
    return categoryHref(dept.key, category, subCategory, type);
};

export const departmentHref = (key: DepartmentType) => filterHref({ section: key });

 
export const useCatalogFilter = (): CatalogFilter => {
    const params = useSearchParams();
    const legacy = params?.get('department'); // purono ?department=grocery link-o cholbe
    const section: DepartmentType = legacy && VALID.has(legacy) ? (legacy as SectionKey) : departmentFromParams(params?.get('demography'), params?.get('category'));
    if (section === 'all') return { section };
    return {
        section,
        category: params?.get('category') ?? undefined,
        subCategory: params?.get('subCategory') ?? undefined,
        type: params?.get('type') ?? undefined,
    };
};

 
export const useDepartment = (): DepartmentType => useCatalogFilter().section;

 
export const useProductsQuery = () => {
    const p = useSearchParams();
    const get = (k: string) => p?.get(k) ?? undefined;
    return { demography: get('demography'), category: get('category'), subCategory: get('subCategory'), type: get('type'), filter: get('filter') };
};

 
export const useSetCatalogFilter = () => {
    const router = useRouter();
    return useCallback((f: CatalogFilter) => router.push(filterHref(f)), [router]);
};

 
export const useSetDepartment = () => {
    const router = useRouter();
    return useCallback(
        (dept?: DepartmentType | Pick<Department, 'key'> | null) => {
            const key: DepartmentType = !dept ? 'all' : typeof dept === 'string' ? dept : dept.key;
            router.push(departmentHref(key));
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