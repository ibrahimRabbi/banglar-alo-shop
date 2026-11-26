
'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import type {
    CatalogFilter,
    Department,
    DepartmentType,
    Product,
    SectionKey,
} from '@/types';

import {
    DEPARTMENTS,
    PRODUCTS_ROUTE,
    categoryHref,
} from '@/data/storeContent';

import { cartStore, summarizeCart } from '@/utils/Cartservice';
import { wishlistStore } from '@/utils/WishList';
import { authStore } from '@/utils/auth';

import {
    getPanel,
    setPanel,
    subscribePanels,
    UiPanel,
} from '@/utils/Uipanal';


/* =========================================
   API CATEGORY TYPE
========================================= */

export type ApiCategorySelection = {
    demography: string;
    category: string;
};


/* =========================================
   CART
========================================= */

export const useCart = () => {
    const items = useSyncExternalStore(
        cartStore.subscribe,
        cartStore.get,
        cartStore.getServerSnapshot
    );

    return {
        items,
        ...summarizeCart(items),
    };
};


/* =========================================
   WISHLIST
========================================= */

export const useWishlist = () =>
    useSyncExternalStore(
        wishlistStore.subscribe,
        wishlistStore.get,
        wishlistStore.getServerSnapshot
    );


/* =========================================
   AUTH
========================================= */

export const useAuth = () => {
    const email = useSyncExternalStore(
        authStore.subscribe,
        authStore.get,
        authStore.getServerSnapshot
    );

    return {
        email,
        isLoggedIn: !!email,
    };
};


/* =========================================
   DEPARTMENT VALIDATION
========================================= */

const VALID = new Set<string>(
    DEPARTMENTS.map((d) => d.key)
);


/* =========================================
   DEPARTMENT FROM URL PARAMS
========================================= */

export const departmentFromParams = (
    demography?: string | null,
    category?: string | null
): DepartmentType => {
    if (!demography) return 'all';

    const match = DEPARTMENTS.find(
        (d) =>
            d.demography === demography &&
            (
                !d.categories ||
                (!!category && d.categories.includes(category))
            )
    );

    return match?.key ?? 'all';
};


/* =========================================
   FILTER URL
========================================= */

export const filterHref = (f: CatalogFilter): string => {
    if (f.section === 'all') return PRODUCTS_ROUTE;

    const dept = DEPARTMENTS.find(
        (d) => d.key === f.section
    );

    if (!dept) return PRODUCTS_ROUTE;

    const category =
        f.category ??
        (dept.categories?.length === 1
            ? dept.categories[0]
            : undefined);

    const subCategory = category
        ? f.subCategory
        : undefined;

    const type = subCategory
        ? f.type
        : undefined;

    return categoryHref(
        dept.key,
        category,
        subCategory,
        type
    );
};


/* =========================================
   DEPARTMENT URL
========================================= */

export const departmentHref = (key: DepartmentType) =>
    filterHref({ section: key });


/* =========================================
   CATALOG FILTER
========================================= */

export const useCatalogFilter = (): CatalogFilter => {
    const params = useSearchParams();

    const legacy = params?.get('department');

    const section: DepartmentType =
        legacy && VALID.has(legacy)
            ? (legacy as SectionKey)
            : departmentFromParams(
                params?.get('demography'),
                params?.get('category')
            );

    if (section === 'all') {
        return { section };
    }

    return {
        section,
        category: params?.get('category') ?? undefined,
        subCategory: params?.get('subCategory') ?? undefined,
        type: params?.get('type') ?? undefined,
    };
};


/* =========================================
   DEPARTMENT
========================================= */

export const useDepartment = (): DepartmentType =>
    useCatalogFilter().section;


/* =========================================
   PRODUCTS QUERY PARAMS
========================================= */

export const useProductsQuery = () => {
    const params = useSearchParams();

    const get = (key: string) =>
        params?.get(key) ?? undefined;

    return {
        demography: get('demography'),
        category: get('category'),
        subCategory: get('subCategory'),
        type: get('type'),
        filter: get('filter'),
    };
};


/* =========================================
   SET CATALOG FILTER
========================================= */

export const useSetCatalogFilter = () => {
    const router = useRouter();

    return useCallback(
        (filter: CatalogFilter) => {
            router.push(filterHref(filter));
        },
        [router]
    );
};


/* =========================================
   SET DEPARTMENT
   Supports:
   1. DepartmentType
   2. Department object
   3. Redux API category object
========================================= */

export const useSetDepartment = () => {
    const router = useRouter();

    return useCallback(
        (
            dept?:
                | DepartmentType
                | Pick<Department, 'key'>
                | ApiCategorySelection
                | null
        ) => {
            if (!dept) {
                router.push(departmentHref('all'));
                return;
            }

            // Redux API category selection
            if (
                typeof dept === 'object' &&
                'demography' in dept
            ) {
                const params = new URLSearchParams();

                params.set('demography', dept.demography);
                params.set('category', dept.category);

                router.push(
                    `${PRODUCTS_ROUTE}?${params.toString()}`
                );

                return;
            }

            // Existing department selection
            const key: DepartmentType =
                typeof dept === 'string'
                    ? dept
                    : dept.key;

            router.push(departmentHref(key));
        },
        [router]
    );
};


/* =========================================
   GO HOME
========================================= */

export const useGoHome = () => {
    const router = useRouter();

    return useCallback(
        () => router.push('/'),
        [router]
    );
};


/* =========================================
   VIEW PRODUCT
========================================= */

export const useViewProduct = () => {
    const router = useRouter();

    return useCallback(
        (product: Pick<Product, 'slug'>) =>
            router.push(
                `/details?slug=${encodeURIComponent(product.slug)}`
            ),
        [router]
    );
};


/* =========================================
   UI PANEL
========================================= */

export const useUiPanel = (name: UiPanel) => {
    const open = useSyncExternalStore(
        subscribePanels,
        () => getPanel(name),
        () => false
    );

    const setOpen = useCallback(
        (value: boolean) => setPanel(name, value),
        [name]
    );

    return [open, setOpen] as const;
};
