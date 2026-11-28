
import type { DepartmentType } from '@/types';

export const SEARCH_ROUTE = '/search';

export type SortKey =
    | 'relevance'
    | 'price-asc'
    | 'price-desc'
    | 'rating';

export const SORT_OPTIONS: { id: SortKey; label: string }[] = [
    { id: 'relevance', label: 'Relevance' },
    { id: 'price-asc', label: 'Price: Low to High' },
    { id: 'price-desc', label: 'Price: High to Low' },
    { id: 'rating', label: 'Top Rated' },
];

export const SEARCH_SUGGESTIONS = [
    'Wireless Headphones',
    'Espresso Machine',
    'Smart Dumbbells',
    'Facial Serum',
    'Ionic Hair Dryer',
    'Wool Coat',
    'Boxy Hoodie',
    'Blazer',
];

// URL helper
export const searchHref = (
    q: string,
    department: DepartmentType = 'all',
    sort: SortKey = 'relevance'
) => {
    const params = new URLSearchParams();

    if (q.trim()) {
        params.set('q', q.trim());
    }

    if (department !== 'all') {
        params.set('dept', department);
    }

    if (sort !== 'relevance') {
        params.set('sort', sort);
    }

    const queryString = params.toString();

    return queryString
        ? `${SEARCH_ROUTE}?${queryString}`
        : SEARCH_ROUTE;
};

// Department query parser
export const parseDepartmentParam = (
    value?: string | null
): DepartmentType => {
    const validDepartments: DepartmentType[] = [
        'all',
        'mens',
        'womens',
        'kids',
        'general',
    ];

    return validDepartments.includes(value as DepartmentType)
        ? (value as DepartmentType)
        : 'all';
};

// Sort query parser
export const parseSortParam = (
    value?: string | null
): SortKey => {
    return SORT_OPTIONS.some((option) => option.id === value)
        ? (value as SortKey)
        : 'relevance';
};
