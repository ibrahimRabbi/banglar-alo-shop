// import { Department, HeroSlide } from '@/types';

// export const HERO_SLIDES: HeroSlide[] = [
//     { id: 1, title: 'THE EVERYTHING PLATFORM', subtitle: 'BAIT TRADITIONAL STOREFRONT', tagline: 'Clothing, grocery, electronics, household, sports and personal care in one place.', cta: 'SHOP ALL DEPARTMENTS', linkDepartment: 'all', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307402/nrixiidyysiplhcxun2u.jpg' },
//     { id: 2, title: 'AUDIO & SMART HARDWARE', subtitle: 'PRECISION ELECTRONICS', tagline: 'Lossless acoustics, active noise cancellation and fast charging.', cta: 'EXPLORE ELECTRONICS', linkDepartment: 'electronics', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307531/jy1ebiw5ajnhusjcpzc9.jpg' },
//     { id: 3, title: 'FRESH DAILY GROCERY', subtitle: 'RICE, OIL & ESSENTIALS', tagline: 'Quality staples delivered to your door with Cash on Delivery.', cta: 'SHOP GROCERY', linkDepartment: 'grocery', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307702/jvshpdadnmmvdrmfpzox.jpg' },
//     { id: 4, title: 'ATELIER CARE & WELLNESS', subtitle: "WOMEN'S CARE & HAIR CARE", tagline: 'Botanical serums, ionic hair tools and daily rituals.', cta: 'EXPLORE BEAUTY & CARE', linkDepartment: 'womens-care', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307591/eph9cvjd38ggtntdm1ad.jpg' },
// ];

// export const DEPARTMENTS: Department[] = [
//     { key: 'clothing', label: 'Clothing', iconName: 'Shirt', count: 235, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307207/eelguim2egb9vfishigo.jpg', tagline: 'Clothing and footwear for men, women and kids.' },
//     { key: 'grocery', demography: 'general', label: 'Grocery', iconName: 'ShoppingBasket', count: 320, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307847/jkysmpzc8kyedxg1gi79.avif', tagline: 'Rice, oil, spices and daily essentials.' },
//     { key: 'electronics', demography: 'general', label: 'Electronics', iconName: 'Tv', count: 142, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307972/cbn65yhxtlofv6bm7qld.jpg', tagline: 'Audio, chargers and smart devices.' },
//     { key: 'household', demography: 'general', label: 'Household', iconName: 'Home', count: 98, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308345/v3ofwmpawdkufbzpfkuk.jpg', tagline: 'Kitchen appliances and home living.' },
//     { key: 'sports', demography: 'general', label: 'Sports & Fitness', iconName: 'Dumbbell', count: 76, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308047/cz9mfeaks95mmvvuwsop.jpg', tagline: 'Home gym gear and activewear.' },
//     { key: 'mens-care', demography: 'mens', label: "Men's Care", iconName: 'Scissors', count: 58, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308502/bmb3xaheql84z8sygkhc.jpg', tagline: 'Grooming kits, shaving and skincare.' },
//     { key: 'womens-care', demography: 'womens', label: "Women's Care", iconName: 'HeartHandshake', count: 64, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307591/eph9cvjd38ggtntdm1ad.jpg', tagline: 'Serums, moisturisers and wellness.' },
//     { key: 'hair-care', demography: 'unisex', label: 'Hair Care', iconName: 'Sparkles', count: 52, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308045/ie3evf3je1insy1qpbpy.jpg', tagline: 'Dryers, oils and scalp treatments.' },
// ];



import type { Department, HeroSlide, Product, SectionKey, DepartmentType } from '@/types';
import { CATEGORY_SECTIONS, getSectionTree } from '@/data/categories';

export const HERO_SLIDES: HeroSlide[] = [
    { id: 1, title: 'THE EVERYTHING PLATFORM', subtitle: 'BAIT TRADITIONAL STOREFRONT', tagline: 'Fashion, kids & baby, grocery, electronics, household, sports and personal care in one place.', cta: 'SHOP ALL DEPARTMENTS', linkDepartment: 'all', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307402/nrixiidyysiplhcxun2u.jpg' },
    { id: 2, title: 'AUDIO & SMART HARDWARE', subtitle: 'PRECISION ELECTRONICS', tagline: 'Lossless acoustics, active noise cancellation and fast charging.', cta: 'EXPLORE ELECTRONICS', linkDepartment: 'electronics', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307531/jy1ebiw5ajnhusjcpzc9.jpg' },
    { id: 3, title: 'FRESH DAILY GROCERY', subtitle: 'RICE, OIL & ESSENTIALS', tagline: 'Quality staples delivered to your door with Cash on Delivery.', cta: 'SHOP GROCERY', linkDepartment: 'grocery', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307702/jvshpdadnmmvdrmfpzox.jpg' },
    { id: 4, title: 'ATELIER CARE & WELLNESS', subtitle: "WOMEN'S BEAUTY & HAIR CARE", tagline: 'Botanical serums, ionic hair tools and daily rituals.', cta: "EXPLORE WOMEN'S", linkDepartment: 'womens', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307591/eph9cvjd38ggtntdm1ad.jpg' },
];

const DEPARTMENT_META: Record<SectionKey, Pick<Department, 'iconName' | 'count' | 'image' | 'tagline'>> = {
    womens: {
        iconName: 'HeartHandshake',
        count: 64,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307591/eph9cvjd38ggtntdm1ad.jpg',
        tagline: 'Fashion, footwear, accessories and beauty.',
    },
    mens: {
        iconName: 'Shirt',
        count: 235,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307207/eelguim2egb9vfishigo.jpg',
        tagline: 'Clothing, footwear, accessories and grooming.',
    },
    kids: {
        iconName: 'Baby',
        count: 40,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794648236/iufbgeyrlztrtzyhr3n2.jpg',
        tagline: 'Clothing, toys, baby care and school essentials.',
    },
    grocery: {
        iconName: 'ShoppingBasket',
        count: 320,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307847/jkysmpzc8kyedxg1gi79.avif',
        tagline: 'Rice, oil, spices and daily essentials.',
    },
    electronics: {
        iconName: 'Tv',
        count: 142,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307972/cbn65yhxtlofv6bm7qld.jpg',
        tagline: 'Audio, chargers and smart devices.',
    },
    household: {
        iconName: 'Home',
        count: 98,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308345/v3ofwmpawdkufbzpfkuk.jpg',
        tagline: 'Kitchen appliances and home living.',
    },
    sports: {
        iconName: 'Dumbbell',
        count: 76,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308047/cz9mfeaks95mmvvuwsop.jpg',
        tagline: 'Home gym gear and sports equipment.',
    },
    'hair-care': {
        iconName: 'Sparkles',
        count: 52,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308045/ie3evf3je1insy1qpbpy.jpg',
        tagline: 'Dryers, oils and scalp treatments.',
    },
    stationary: {
        iconName: 'Pencil',
        count: 0,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794743003/sqolenjceb1qzcpel6wb.jpg',
        tagline: 'School, office and creative stationery essentials.',
    },

    'printing-packaging': {
        iconName: 'Package',
        count: 0,
        image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794741187/nrbfocfhvg2lkohitcfi.jpg',
        tagline: 'Professional printing and product packaging solutions.',
    },
};

export const DEPARTMENTS: Department[] = CATEGORY_SECTIONS.map((s) => ({
    key: s.key as SectionKey,
    label: s.label,
    demography: s.demography,
    categories: s.categories,
    ...DEPARTMENT_META[s.key as SectionKey],
}));

const inDepartment = (p: Pick<Product, 'demography' | 'category'>, d: Department) =>
    d.demography === p.demography && (!d.categories || d.categories.includes(p.category));

/** Shobcheye specific department (category-wala age): women's hair care -> 'hair-care', women's clothing -> 'womens' */
export const getDepartmentKey = (p: Pick<Product, 'demography' | 'category'>): SectionKey | undefined => {
    const hits = DEPARTMENTS.filter((d) => inDepartment(p, d));
    return (hits.find((d) => d.categories) ?? hits[0])?.key;
};

/** Ek product ekadhik department-e thakte pare (women's hair care: "womens" ar "hair-care" dutoi) */
export const productMatchesDepartment = (p: Pick<Product, 'demography' | 'category'>, key: DepartmentType): boolean => {
    if (key === 'all') return true;
    const d = DEPARTMENTS.find((x) => x.key === key);
    return !!d && inDepartment(p, d);
};

export const PRODUCTS_ROUTE = '/products';

export const DEMOGRAPHY_LABEL: Record<string, string> = {
    mens: "Men's",
    womens: "Women's",
    kids: 'Kids & Baby',
    general: 'General',
};

export const productsHref = (p: { demography?: string; category?: string; subCategory?: string; type?: string; filter?: string }) => {
    const q = new URLSearchParams();
    if (p.demography) q.set('demography', p.demography);
    if (p.category) q.set('category', p.category);
    if (p.subCategory) q.set('subCategory', p.subCategory);
    if (p.type) q.set('type', p.type);
    if (p.filter) q.set('filter', p.filter);
    const s = q.toString();
    return s ? `${PRODUCTS_ROUTE}?${s}` : PRODUCTS_ROUTE;
};

/** Link to a listing page for a storefront section (used by the navbar mega menu). */
export const categoryHref = (department: SectionKey, category?: string, subCategory?: string, type?: string) => {
    const demography = DEPARTMENTS.find((d) => d.key === department)?.demography;
    return productsHref({ demography, category, subCategory, type });
};

export interface MenuGroup {
    title: string;
    href: string;
    links: { label: string; href: string }[];
}

export const getMenuGroups = (dept: Department): MenuGroup[] => {
    const entries = Object.entries(getSectionTree(dept));

    if (entries.length === 1) {
        const [category, subs] = entries[0];
        return Object.entries(subs).map(([sub, types]) => ({
            title: sub,
            href: categoryHref(dept.key, category, sub),
            links: types.slice(0, 4).map((t) => ({ label: t, href: categoryHref(dept.key, category, sub, t) })),
        }));
    }

    return entries.map(([category, subs]) => ({
        title: category,
        href: categoryHref(dept.key, category),
        links: Object.keys(subs)
            .slice(0, 6)
            .map((sub) => ({ label: sub, href: categoryHref(dept.key, category, sub) })),
    }));
};