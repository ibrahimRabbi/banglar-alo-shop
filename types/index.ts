// Framework-agnostic models. Plain interfaces only, so the same file
// can be copied into an Angular project (or used as the API contract).
import type { CategoryDemography } from '@/data/categories';

/** womens | mens | kids | general  (same as the taxonomy in categories.ts) */
export type Demography = CategoryDemography;

 
export type Category = string;

/** Top-level storefront sections (matches CATEGORY_SECTIONS keys in categories.ts) */
export type SectionKey =
    | 'womens'| 'mens'| 'kids'| 'grocery'| 'electronics'| 'household'| 'sports'| 'hair-care';

export type DepartmentType = SectionKey | 'all';

export type ListingTag =| 'new-arrival'| 'features'| 'mega-offer'| 'best-seller'| 'flash-deal';

export interface SizeStock {
    size: string;  
    stock: number;
    _id?: string;
}

export interface Variant {
    _id?: string;
    color: string;  
    colorHex?: string;
    sizes: SizeStock[];
    images: string[];
}


export interface Product {
    _id: string;
    slug: string;
    sku?: string;
    brand?: string;
    title: string;
    description: string;
    price: number;
    previous_price?: number;
    coverImage: string;
    sizeGuide?: string;
    demography: Demography;
    category: Category;
    subCategory: string;
    type: string;
    catalogCategory?: string;
    catalogType?: string;
    optionLabel?: string; 
    materials: string[];
    details: string[];
    careGuide: string;
    deliveryInfo: string;
    variants: Variant[];
    listing: ListingTag[];  
    rating?: number;
    reviewsCount?: number;
    badge?: string;
    isActive?: boolean;
    createdAt: string; 
    updatedAt: string;
}

export interface CartItem {
    productId: string;
    slug?: string; // cart theke product page-e jawar jonno
    title: string;
    image: string;
    price: number;
    color: string;
    size: string;
    quantity: number;
}

export interface WishlistItem {
    _id: string;
    coverImage: string;
    title: string;
    price: number;
    previous_price?: number;
    category?: string;
}

/** A storefront section (Women's, Men's, Kids & Baby, Grocery ...) */
export interface Department {
    key: SectionKey;
    label: string;
    iconName: string;
    demography: Demography;
    /** if set, the section only covers these categories of its demography */
    categories?: string[];
    count: number;
    image: string;
    tagline: string;
}

export interface HeroSlide {
    id: number;
    title: string;
    subtitle: string;
    tagline: string;
    cta: string;
    linkDepartment?: DepartmentType;
    image: string;
}

export interface Address {
    _id: string;
    fullName: string;
    phoneNumber: string; // 11 digit
    district: string;
    address: string;
    additionalInstruction?: string;
}