import type { DepartmentType, Product } from '@/types';
import { PRODUCTS } from '@/data/products';
import { DEPARTMENTS, DEMOGRAPHY_LABEL, productMatchesDepartment } from '@/data/storeContent';

export const SEARCH_ROUTE = '/search';

export type SortKey = 'relevance' | 'price-asc' | 'price-desc' | 'rating';
export const SORT_OPTIONS: { id: SortKey; label: string }[] = [
    { id: 'relevance', label: 'Relevance' },
    { id: 'price-asc', label: 'Price: Low to High' },
    { id: 'price-desc', label: 'Price: High to Low' },
    { id: 'rating', label: 'Top Rated' },
];

export const SEARCH_SUGGESTIONS = ['Wireless Headphones', 'Espresso Machine', 'Smart Dumbbells', 'Facial Serum', 'Ionic Hair Dryer', 'Wool Coat', 'Boxy Hoodie', 'Blazer'];

// ── helpers ───────────────────────────────────────────────────────────
/** lowercase, apostrophe soriye ("women's" -> "womens"), & -> and, baki symbol -> space */
export const normalize = (s?: string | null) =>
    (s ?? '')
        .toLowerCase()
        .replace(/['’`]/g, '')
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9\u0980-\u09ff]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

const STOP = new Set(['and', 'the', 'for', 'of', 'with']);
const tokensOf = (q: string) => normalize(q).split(' ').filter((t) => t.length > 1 && !STOP.has(t));

/** "shoes" -> ["shoes","shoe"], "oils" -> ["oils","oil"] */
const variantsOf = (t: string) => {
    const v = [t];
    if (t.length > 3 && t.endsWith('es')) v.push(t.slice(0, -2));
    if (t.length > 3 && t.endsWith('s')) v.push(t.slice(0, -1));
    return v;
};

type FieldKey = 'title' | 'brand' | 'type' | 'subCategory' | 'category' | 'demography' | 'description';
const WEIGHTS: Record<FieldKey, number> = { title: 10, brand: 6, type: 5, subCategory: 5, category: 4, demography: 3, description: 1 };

interface Indexed {
    product: Product;
    fields: Record<FieldKey, { text: string; words: string[] }>;
}
const field = (s: string) => {
    const text = normalize(s);
    return { text, words: text ? text.split(' ') : [] };
};
const indexProduct = (p: Product): Indexed => ({
    product: p,
    fields: {
        title: field(p.title),
        brand: field(p.brand ?? ''),
        type: field(`${p.type ?? ''} ${p.catalogType ?? ''}`),
        subCategory: field(`${p.subCategory ?? ''} ${p.catalogSubCategory ?? ''}`),
        category: field(`${p.category ?? ''} ${p.catalogCategory ?? ''}`),
        demography: field(DEMOGRAPHY_LABEL[p.demography ?? 'general'] ?? ''),
        description: field(p.description ?? ''),
    },
});

const cache = new WeakMap<Product[], Indexed[]>();
const indexOf = (products: Product[]) => {
    let idx = cache.get(products);
    if (!idx) {
        idx = products.map(indexProduct);
        cache.set(products, idx);
    }
    return idx;
};

/** Ekta token ei field-e mile kina: word-er shuru, ba (4+ okkhor hole) majhkhane */
const tokenMatchesField = (f: { text: string; words: string[] }, token: string) =>
    variantsOf(token).some((v) => f.words.some((w) => w.startsWith(v)) || (v.length >= 4 && f.text.includes(v)));

// ── main search ───────────────────────────────────────────────────────
export interface SearchOptions {
    department?: DepartmentType;
    sort?: SortKey;
    products?: Product[];
}

/**
 * Shob token (space diye alada shobdo) mile tobei product ashbe (AND).
 * Score: title > brand > type/subCategory > category > demography > description.
 * Query khali hole department-er shob product ferot dey.
 */
export const searchCatalog = (query: string, opts: SearchOptions = {}): Product[] => {
    const { department = 'all', sort = 'relevance', products = PRODUCTS } = opts;
    const tokens = tokensOf(query);
    const phrase = tokens.join(' ');

    const scored: { product: Product; score: number }[] = [];
    for (const item of indexOf(products)) {
        const p = item.product;
        if (p.isActive === false) continue;
        if (!productMatchesDepartment(p, department)) continue;

        let score = 0;
        let ok = true;
        for (const token of tokens) {
            let best = 0;
            (Object.keys(WEIGHTS) as FieldKey[]).forEach((k) => {
                if (tokenMatchesField(item.fields[k], token)) {
                    let w = WEIGHTS[k];
                    if (k === 'title' && item.fields.title.words[0]?.startsWith(token)) w += 2;
                    best = Math.max(best, w);
                }
            });
            if (best === 0) {
                ok = false;
                break;
            }
            score += best;
        }
        if (!ok) continue;
        if (phrase && item.fields.title.text.includes(phrase)) score += 8;
        scored.push({ product: p, score: score + (p.rating ?? 0) * 0.1 });
    }

    const byRelevance = scored.sort((a, b) => b.score - a.score).map((s) => s.product);
    if (sort === 'price-asc') return [...byRelevance].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...byRelevance].sort((a, b) => b.price - a.price);
    if (sort === 'rating') return [...byRelevance].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return byRelevance;
};

/** Query-r jonno prottek department-e koyta product mile (filter chip-er count) */
export const countByDepartment = (query: string, products: Product[] = PRODUCTS): Record<DepartmentType, number> => {
    const all = searchCatalog(query, { products });
    const out = { all: all.length } as Record<DepartmentType, number>;
    DEPARTMENTS.forEach((d) => (out[d.key] = all.filter((p) => productMatchesDepartment(p, d.key)).length));
    return out;
};

// ── URL ───────────────────────────────────────────────────────────────
export const searchHref = (q: string, department: DepartmentType = 'all', sort: SortKey = 'relevance') => {
    const p = new URLSearchParams();
    if (q.trim()) p.set('q', q.trim());
    if (department !== 'all') p.set('dept', department);
    if (sort !== 'relevance') p.set('sort', sort);
    const s = p.toString();
    return s ? `${SEARCH_ROUTE}?${s}` : SEARCH_ROUTE;
};

export const parseDepartmentParam = (v?: string | null): DepartmentType => (v && DEPARTMENTS.some((d) => d.key === v) ? (v as DepartmentType) : 'all');
export const parseSortParam = (v?: string | null): SortKey => (SORT_OPTIONS.some((o) => o.id === v) ? (v as SortKey) : 'relevance');