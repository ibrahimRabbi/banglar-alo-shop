// Framework-agnostic models. Plain interfaces only, so the same file
// can be copied into an Angular project (or used as the API contract).

/** Taxonomy-r category key (data/categories.ts): 'clothing', 'footwear', 'grocery', 'hair care' ... */
export type Category = string;

/** Top-level section (nav / department): data/categories.ts-er CATEGORY_SECTIONS */
export type SectionKey = 'womens' | 'mens' | 'kids' | 'grocery' | 'electronics' | 'household' | 'sports' | 'hair-care';

export type DepartmentType = SectionKey | 'all';

export type Demography = 'mens' | 'womens' | 'kids' | 'unisex' | 'general';

export type ListingTag = 'new-arrival' | 'features' | 'mega-offer' | 'best-seller' | 'flash-deal';

export interface SizeStock {
    size: string; // "M", "1 kg", "30ml", "Standard Edition" ...
    stock: number;
    _id?: string;
}

export interface Variant {
    _id?: string;
    color: string; // use "Standard" when a product has no colour options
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

    // Taxonomy (data/categories.ts): demography -> category -> subCategory -> type
    demography?: Demography; // 'general' = gender-neutral (grocery, electronics ...)
    category: Category;
    subCategory: string;
    type?: string;
    optionLabel?: string; // e.g. "Select Size" (na dile category theke auto hoy)

    materials: string[];
    details: string[];
    careGuide: string;
    deliveryInfo: string;

    variants: Variant[];
    listing: ListingTag[]; // replaces isFeatured / isMegaOffer booleans
    catalogCategory?: string;
    catalogType?: string;
    catalogSubCategory?: string;

    rating?: number;
    reviewsCount?: number;
    badge?: string;
    isActive?: boolean;

    createdAt: string; // ISO string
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

export interface Department {
    key: SectionKey;
    label: string;
    iconName: string;
    demography: Exclude<Demography, 'unisex'>; // 'womens' | 'mens' | 'kids' | 'general' (data/categories.ts-er moto)
    count: number;
    image: string;
    tagline: string;
    /** na dile oi demography-r shob category (grocery -> ['grocery']) */
    categories?: string[];
}

/** Listing/filter state: section + (optional) category -> subCategory -> type */
export interface CatalogFilter {
    section: DepartmentType;
    category?: string;
    subCategory?: string;
    type?: string;
}

export interface HeroSlide {
    id: number;
    title: string;
    subtitle: string;
    tagline: string;
    cta: string;
    linkDepartment: DepartmentType; // shob slide-e ache, tai required
    image: string;
}

export interface Address {
    _id: string;
    fullName: string;
    phoneNumber: string; 
    district: string;
    address: string;
    additionalInstruction?: string;
}