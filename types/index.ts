// Framework-agnostic models. Plain interfaces only, so the same file
// can be copied into an Angular project (or used as the API contract).

export type Category =
    | 'clothing'
    | 'grocery'
    | 'electronics'
    | 'household'
    | 'sports'
    | 'mens-care'
    | 'womens-care'
    | 'hair-care';

export type DepartmentType = Category | 'all';

export type Demography = 'mens' | 'womens' | 'kids' | 'unisex' | 'general';

export type ListingTag =
    | 'new-arrival'
    | 'features'
    | 'mega-offer'
    | 'best-seller'
    | 'flash-deal';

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

    category: Category;
    subCategory: string;
    demography?: Demography;
    type?: string; // e.g. "embroidery", "organic", "wireless"
    optionLabel?: string; // e.g. "Select Size" (na dile category theke auto hoy)

    materials: string[];
    details: string[];
    careGuide: string;
    deliveryInfo: string;

    variants: Variant[];
    listing: ListingTag[]; // replaces isFeatured / isMegaOffer booleans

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
    key: Category;
    label: string;
    iconName: string;
    demography: Demography;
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