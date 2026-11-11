import { Department, HeroSlide } from '@/types';
 


export const HERO_SLIDES: HeroSlide[] = [
    { id: 1, title: 'THE EVERYTHING PLATFORM', subtitle: 'BAIT TRADITIONAL STOREFRONT', tagline: 'Clothing, grocery, electronics, household, sports and personal care in one place.', cta: 'SHOP ALL DEPARTMENTS', linkDepartment: 'all', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307402/nrixiidyysiplhcxun2u.jpg' },
    { id: 2, title: 'AUDIO & SMART HARDWARE', subtitle: 'PRECISION ELECTRONICS', tagline: 'Lossless acoustics, active noise cancellation and fast charging.', cta: 'EXPLORE ELECTRONICS', linkDepartment: 'electronics', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307531/jy1ebiw5ajnhusjcpzc9.jpg' },
    { id: 3, title: 'FRESH DAILY GROCERY', subtitle: 'RICE, OIL & ESSENTIALS', tagline: 'Quality staples delivered to your door with Cash on Delivery.', cta: 'SHOP GROCERY', linkDepartment: 'grocery', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307702/jvshpdadnmmvdrmfpzox.jpg' },
    { id: 4, title: 'ATELIER CARE & WELLNESS', subtitle: "WOMEN'S CARE & HAIR CARE", tagline: 'Botanical serums, ionic hair tools and daily rituals.', cta: 'EXPLORE BEAUTY & CARE', linkDepartment: 'womens-care', image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307591/eph9cvjd38ggtntdm1ad.jpg' },
];

export const DEPARTMENTS: Department[] = [
    { key: 'clothing', demography:'mens' , label: 'Mens Clothing', iconName: 'Shirt', count: 235, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307207/eelguim2egb9vfishigo.jpg', tagline: 'T-shirts, hoodies, blazers and coats.' },
    { key: 'grocery', demography:'general', label: 'Grocery', iconName: 'ShoppingBasket', count: 320, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307847/jkysmpzc8kyedxg1gi79.avif', tagline: 'Rice, oil, spices and daily essentials.' },
    { key: 'electronics', demography:'general', label: 'Electronics',  iconName: 'Tv', count: 142, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307972/cbn65yhxtlofv6bm7qld.jpg', tagline: 'Audio, chargers and smart devices.' },
    { key: 'household', demography:'general', label: 'Household', iconName: 'Home', count: 98, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308345/v3ofwmpawdkufbzpfkuk.jpg', tagline: 'Kitchen appliances and home living.' },
    { key: 'sports', demography: 'general', label: 'Sports & Fitness', iconName: 'Dumbbell', count: 76, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308047/cz9mfeaks95mmvvuwsop.jpg', tagline: 'Home gym gear and activewear.' },
    { key: 'mens-care', demography: 'mens', label: "Men's Care", iconName: 'Scissors', count: 58, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308502/bmb3xaheql84z8sygkhc.jpg', tagline: 'Grooming kits, shaving and skincare.' },
    { key: 'womens-care', demography: 'womens', label: "Women's Care", iconName: 'HeartHandshake', count: 64, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794307591/eph9cvjd38ggtntdm1ad.jpg', tagline: 'Serums, moisturisers and wellness.' },
    { key: 'hair-care', demography: 'womens', label: 'Hair Care', iconName: 'Sparkles', count: 52, image: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1794308045/ie3evf3je1insy1qpbpy.jpg', tagline: 'Dryers, oils and scalp treatments.' },
];