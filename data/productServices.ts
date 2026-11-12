import { DepartmentType, Product } from '@/types';
import { PRODUCTS } from '@/data/products';

// ── Async "API" layer ─────────────────────────────────────────────
// Swap the bodies for fetch()/HttpClient later. Callers never change.
export const productApi = {
    async list(): Promise<Product[]> {
        return PRODUCTS;
    },
    async getBySlug(slug: string): Promise<Product | undefined> {
        return PRODUCTS.find((p) => p.slug === slug);
    },
    async getById(id: string): Promise<Product | undefined> {
        return PRODUCTS.find((p) => p._id === id);
    },
};

// ── Pure helpers (no framework imports) ───────────────────────────
export const filterByDepartment = (products: Product[], dept: DepartmentType) =>
    dept === 'all' ? products : products.filter((p) => p.category === dept);

export const hasTag = (p: Product, tag: Product['listing'][number]) => p.listing.includes(tag);

export const getMegaOffers = (products: Product[]) =>
    products.filter((p) => hasTag(p, 'mega-offer') || (p.previous_price ?? 0) > p.price);

export const discountPercent = (p: Product) =>
    p.previous_price && p.previous_price > p.price
        ? Math.round(((p.previous_price - p.price) / p.previous_price) * 100)
        : 0;

export const totalStock = (p: Product) =>
    p.variants.reduce((a, v) => a + v.sizes.reduce((s, z) => s + z.stock, 0), 0);

export const searchProducts = (products: Product[], q: string) => {
    const s = q.trim().toLowerCase();
    if (!s) return products;
    return products.filter((p) =>
        [p.title, p.brand, p.category, p.catalogCategory, p.subCategory, p.catalogType, p.type, p.description]
            .filter(Boolean)
            .some((f) => f!.toLowerCase().includes(s))
    );
};