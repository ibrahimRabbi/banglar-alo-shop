

export type CategoryDemography = 'womens' | 'mens' | 'kids' | 'general';
export type SubCategoryTree = Record<string, string[]>;
export interface CategoryDoc {
    demography: CategoryDemography;
    categories: Record<string, SubCategoryTree>;
}


export const CATEGORY_DOCS: CategoryDoc[] = [
    {
        demography: 'womens',
        categories: {
            clothing: {
                'tops & t-shirts': ['basic tops', 'graphic tees', 'crop tops', 'tunics', 'henley tops'],
                shirts: ['casual shirts', 'formal shirts', 'denim shirts', 'linen shirts'],
                dresses: ['casual dresses', 'party dresses', 'bodycon dresses', 'maxi dresses', 'mini dresses'],
                jeans: ['skinny fit', 'straight fit', 'bootcut', 'mom fit', 'boyfriend jeans', 'wide leg'],
                'trousers & pants': ['formal trousers', 'palazzo pants', 'cargo pants', 'culottes'],
                skirts: ['mini skirts', 'midi skirts', 'maxi skirts', 'pleated skirts', 'denim skirts'],
                shorts: ['denim shorts', 'cotton shorts', 'high-waist shorts', 'sports shorts'],
                'jackets & coats': ['leather jackets', 'denim jackets', 'blazers', 'trench coats', 'winter coats'],
                'sweaters & hoodies': ['pullover sweaters', 'cardigans', 'zip hoodies', 'sweatshirts'],
                'ethnic wear': ['sarees', 'salwar kameez', 'kurtis', 'lehengas', 'anarkali suits'],
                nightwear: ['pajama sets', 'night dresses', 'lounge wear', 'robes'],
            },
            footwear: {
                'casual shoes': ['slip-ons', 'ballet flats', 'loafers', 'canvas shoes'],
                'formal shoes': ['pumps', 'block heels', 'kitten heels', 'oxford shoes'],
                heels: ['stilettos', 'wedges', 'platform heels', 'cone heels'],
                sneakers: ['low top sneakers', 'high top sneakers', 'running sneakers', 'fashion sneakers'],
                'sports shoes': ['running shoes', 'training shoes', 'walking shoes', 'gym shoes'],
                sandals: ['flat sandals', 'gladiator sandals', 'heeled sandals', 'sports sandals'],
                boots: ['ankle boots', 'knee-high boots', 'chelsea boots', 'combat boots'],
            },
            accessories: {
                watches: ['analog watches', 'digital watches', 'smart watches', 'bracelet watches'],
                handbags: ['tote bags', 'shoulder bags', 'sling bags', 'clutches', 'satchels'],
                wallets: ['zip wallets', 'bi-fold wallets', 'card holders', 'coin pouches'],
                sunglasses: ['aviator', 'cat eye', 'oversized', 'round', 'sports sunglasses'],
                jewelry: ['necklaces', 'earrings', 'bracelets', 'rings', 'anklets'],
                'hair accessories': ['hair bands', 'clips', 'scrunchies', 'headbands'],
                belts: ['leather belts', 'chain belts', 'wide belts', 'elastic belts'],
                'scarves & stoles': ['silk scarves', 'cotton scarves', 'winter stoles', 'printed scarves'],
            },
            'sports & active wear': {
                'gym wear': ['sports bras', 'tank tops', 'gym t-shirts', 'leggings', 'gym shorts'],
                'track pants & leggings': ['slim fit track pants', 'yoga leggings', 'running leggings', 'capri leggings'],
                'sports t-shirts': ['polyester t-shirts', 'dri-fit t-shirts', 'performance tees', 'crop sports tees'],
                'jackets & hoodies': ['track jackets', 'zip hoodies', 'sweatshirts', 'windcheaters'],
                'sports shoes': ['running shoes', 'walking shoes', 'training shoes', 'gym shoes'],
            },

            'hair-care': {
                shampoo: ['sulfate-free shampoo', 'anti-dandruff shampoo', 'volumizing shampoo', 'color-protect shampoo'],
                conditioner: ['moisturizing conditioner', 'leave-in conditioner', 'color-protect conditioner', 'deep conditioner'],
                'hair oils & serums': ['coconut oil', 'argan oil', 'hair serum', 'hair tonic', 'amla oil'],
            },
            'womens-care': {
                skincare: ['face wash', 'serums', 'moisturizers', 'sunscreen', 'face masks'],
                makeup: ['foundation & concealer', 'lipsticks', 'eyeliner & kajal', 'mascara', 'nail polish'],
                'bath & body': ['body wash', 'body lotions', 'body scrubs', 'soaps', 'body oils'],
                fragrances: ['perfumes', 'body mists', 'deodorants', 'roll-ons'],
                'feminine hygiene': ['sanitary pads', 'panty liners', 'intimate wash', 'menstrual cups'],
                'shaving & hair removal': ['razors', 'wax strips', 'epilators', 'shaving creams'],
                'body care': ['body scrubs', 'body lotions', 'body oils', 'hand creams'],
                'wellness & supplements': ['vitamins', 'herbal supplements', 'protein powders', 'detox teas'],
            },
        },
    },
    {
        demography: 'mens',
        categories: {
            clothing: {
                't-shirts & polos': ['basic t-shirts', 'graphic tees', 'polo shirts', 'henley t-shirts', 'oversized t-shirts'],
                shirts: ['casual shirts', 'formal shirts', 'denim shirts', 'linen shirts', 'flannel shirts'],
                jeans: ['skinny fit', 'slim fit', 'straight fit', 'regular fit', 'bootcut', 'relaxed fit'],
                'trousers & pants': ['formal trousers', 'chinos', 'cargo pants', 'joggers', 'corduroy pants'],
                shorts: ['denim shorts', 'cotton shorts', 'cargo shorts', 'sports shorts'],
                'jackets & coats': ['leather jackets', 'denim jackets', 'bomber jackets', 'blazers', 'winter coats'],
                'sweaters & hoodies': ['pullover sweaters', 'cardigans', 'zip hoodies', 'sweatshirts'],
                'suits & formal wear': ['two-piece suits', 'three-piece suits', 'tuxedos', 'waistcoats'],
                'ethnic wear': ['panjabis', 'fatuas', 'kurta pajama sets', 'sherwanis', 'lungis'],
                'innerwear & nightwear': ['vests', 'briefs & boxers', 'pajama sets', 'lounge wear', 'robes'],
            },
            footwear: {
                'casual shoes': ['slip-ons', 'loafers', 'canvas shoes', 'boat shoes'],
                'formal shoes': ['oxford shoes', 'derby shoes', 'monk straps', 'formal loafers'],
                sneakers: ['low top sneakers', 'high top sneakers', 'running sneakers', 'fashion sneakers'],
                'sports shoes': ['running shoes', 'training shoes', 'walking shoes', 'gym shoes', 'football boots'],
                'sandals & slippers': ['flat sandals', 'sports sandals', 'slides', 'flip-flops', 'leather sandals'],
                boots: ['chelsea boots', 'combat boots', 'ankle boots', 'chukka boots'],
            },
            accessories: {
                watches: ['analog watches', 'digital watches', 'smart watches', 'chronograph watches'],
                bags: ['backpacks', 'messenger bags', 'laptop bags', 'duffle bags', 'sling bags'],
                wallets: ['bi-fold wallets', 'tri-fold wallets', 'card holders', 'money clips'],
                sunglasses: ['aviator', 'wayfarer', 'round', 'sports sunglasses'],
                belts: ['leather belts', 'canvas belts', 'reversible belts', 'formal belts'],
                'caps & hats': ['baseball caps', 'beanies', 'bucket hats', 'formal caps'],
                'ties & cufflinks': ['neckties', 'bow ties', 'cufflinks', 'pocket squares'],
                'scarves & mufflers': ['cotton scarves', 'wool mufflers', 'printed scarves'],
                jewelry: ['chains', 'bracelets', 'rings', 'pendants'],
            },
            'sports-fitness': {
                'gym wear': ['tank tops', 'gym t-shirts', 'gym shorts', 'compression wear', 'stringers'],
                'track pants & joggers': ['slim fit track pants', 'joggers', 'training pants', 'running tights'],
                'sports t-shirts': ['polyester t-shirts', 'dri-fit t-shirts', 'performance tees', 'sleeveless sports tees'],
                'jackets & hoodies': ['track jackets', 'zip hoodies', 'sweatshirts', 'windcheaters'],
                'sports shoes': ['running shoes', 'walking shoes', 'training shoes', 'gym shoes'],
            },
            'mens-care': {
                shaving: ['razors', 'shaving foam & gel', 'aftershave', 'electric shavers'],
                'beard care': ['beard oil', 'beard balm', 'beard wash', 'combs & brushes',
                    'beard-grooming-kits'],
                'trimmers & grooming tools': ['beard trimmers', 'hair clippers', 'nose & ear trimmers', 'multi-grooming trimmers'],
                skincare: ['face wash', 'moisturizers', 'sunscreen', 'face scrubs', 'after-shave balm'],
                fragrances: ['perfumes', 'deodorants', 'body sprays', 'attar'],
                'bath & body': ['body wash', 'soaps', 'talcum powder', 'body lotion'],
            },
            'hair-care': {
                shampoo: ['anti-dandruff shampoo', 'volumizing shampoo', 'color-protect shampoo', 'sulfate-free shampoo'],
                conditioner: ['moisturizing conditioner', 'leave-in conditioner', 'color-protect conditioner', 'deep conditioner'],
                'hair oils & serums': ['coconut oil', 'argan oil', 'hair serum', 'hair tonic', 'amla oil'],
            },
        },
    },
    {
        demography: 'kids',
        categories: {
            clothing: {
                'baby clothing': ['rompers', 'onesies', 'sleepsuits', 'baby sets', 'bibs & burp cloths'],
                'boys clothing': ['t-shirts', 'shirts', 'jeans & pants', 'shorts', 'jackets & hoodies'],
                'girls clothing': ['frocks & dresses', 'tops & t-shirts', 'leggings & jeans', 'skirts', 'jackets & hoodies'],
                'kids ethnic wear': ['panjabis', 'salwar kameez', 'lehengas', 'sherwanis'],
                'kids nightwear': ['pajama sets', 'night dresses', 'night suits', 'robes'],
                'school uniforms': ['school shirts', 'school pants & skirts', 'school blazers', 'school sweaters'],
            },
            footwear: {
                'baby shoes': ['booties', 'crib shoes', 'first walkers', 'baby sandals'],
                'school shoes': ['black school shoes', 'canvas school shoes', 'school sandals'],
                'casual shoes': ['slip-ons', 'loafers', 'canvas shoes', 'velcro shoes'],
                sneakers: ['low top sneakers', 'high top sneakers', 'light-up sneakers'],
                'sandals & slippers': ['flat sandals', 'sports sandals', 'flip-flops', 'clogs'],
                'sports shoes': ['running shoes', 'football boots', 'training shoes'],
            },
            'toys & games': {
                'soft toys': ['teddy bears', 'plush animals', 'character plush', 'pillow toys'],
                'educational toys': ['learning toys', 'alphabet & number toys', 'puzzles', 'stem kits', 'musical toys'],
                'building & construction': ['building blocks', 'brick sets', 'magnetic tiles'],
                'remote control & vehicles': ['rc cars', 'toy cars', 'trains & tracks', 'drones'],
                'dolls & playsets': ['fashion dolls', 'baby dolls', 'doll houses', 'kitchen playsets', 'doctor sets'],
                'board games & puzzles': ['board games', 'card games', 'jigsaw puzzles'],
                'outdoor play': ['balls', 'bicycles & scooters', 'swings & slides', 'water toys'],
            },
            'baby care': {
                'diapers & wipes': ['disposable diapers', 'cloth diapers', 'pull-up pants', 'baby wipes'],
                feeding: ['baby bottles', 'sippy cups', 'breast pumps', 'baby food', 'formula milk', 'sterilizers'],
                'bath & skincare': ['baby soap', 'baby shampoo', 'baby lotion', 'baby oil', 'baby powder', 'bath tubs'],
                'health & safety': ['thermometers', 'nasal aspirators', 'baby monitors', 'safety gates', 'baby nail clippers'],
                'maternity & nursing': ['nursing pillows', 'nursing covers', 'breast pads', 'maternity pillows'],
            },
            'baby gear': {
                'strollers & prams': ['standard strollers', 'travel strollers', 'jogging strollers', 'prams'],
                'car seats': ['infant car seats', 'convertible car seats', 'booster seats'],
                'cribs & bedding': ['cribs', 'cradles', 'baby mattresses', 'baby bedding sets', 'mosquito nets'],
                'carriers & slings': ['baby carriers', 'slings & wraps', 'hip seats'],
                'high chairs & seating': ['high chairs', 'booster chairs', 'bouncers', 'baby rockers'],
                'play mats & gyms': ['play mats', 'activity gyms', 'playpens', 'ball pits'],
            },
            'school & stationery': {
                'school bags': ['school backpacks', 'trolley bags', 'mini backpacks'],
                'lunch & hydration': ['lunch boxes', 'water bottles', 'tiffin boxes', 'insulated flasks'],
                stationery: ['notebooks', 'pens & pencils', 'geometry boxes', 'erasers & sharpeners'],
                'art & craft': ['coloring books', 'crayons & colors', 'clay & dough', 'craft kits'],
            },
            'kids accessories': {
                'hair & fashion accessories': ['hair bands', 'hair clips', 'headbands', 'bows'],
                'caps & sunglasses': ['kids caps', 'sun hats', 'kids sunglasses'],
                'kids watches': ['analog kids watches', 'digital kids watches', 'smart kids watches'],
            },
        },
    },
    {
        demography: 'general',
        categories: {
            grocery: {
                'rice, flour & grains': ['miniket rice', 'nazirshail rice', 'basmati rice', 'atta', 'maida', 'suji', 'oats'],
                'lentils & pulses': ['masoor dal', 'moong dal', 'chickpeas', 'mashkalai dal', 'green peas'],
                'cooking oil & ghee': ['mustard oil', 'soybean oil', 'sunflower oil', 'olive oil', 'ghee'],
                'spices & masalas': ['whole spices', 'ground spices', 'masala mixes', 'biryani masala', 'panch phoron'],
                'sugar, salt & sweeteners': ['sugar', 'salt', 'honey', 'jaggery'],
                'dairy & eggs': ['liquid milk', 'powder milk', 'butter', 'cheese', 'yogurt', 'eggs'],
                'fresh produce': ['vegetables', 'leafy greens', 'seasonal fruits', 'onions & potatoes'],
                'meat & fish': ['chicken', 'beef', 'mutton', 'fresh fish', 'frozen fish'],
                bakery: ['bread', 'buns', 'cakes', 'rusk'],
                'snacks & biscuits': ['biscuits', 'chips & crisps', 'chanachur', 'chocolates', 'candies'],
                beverages: ['tea', 'coffee', 'soft drinks', 'juices', 'drinking water', 'energy drinks'],
                'breakfast & packaged foods': ['cereals', 'instant noodles', 'pasta', 'jams & spreads', 'sauces & ketchup', 'canned foods'],
                'dry fruits & nuts': ['almonds', 'cashews', 'raisins', 'dates', 'pistachios', 'walnuts'],
                'frozen foods': ['frozen snacks', 'frozen vegetables', 'ice cream', 'frozen parathas'],
            },
            electronics: {
                'mobiles & tablets': ['smartphones', 'feature phones', 'tablets', 'e-readers'],
                'mobile accessories': ['phone cases', 'screen protectors', 'chargers & cables', 'phone holders', 'selfie sticks'],
                'headphones & earphones': ['over-ear headphones', 'in-ear earphones', 'true wireless earbuds', 'neckband earphones', 'gaming headsets'],
                'speakers & soundbars': ['bluetooth speakers', 'soundbars', 'home theatre systems', 'party speakers'],
                'computers & laptops': ['laptops', 'desktop computers', 'all-in-one pcs', 'monitors'],
                'computer accessories': ['keyboards', 'mice', 'webcams', 'external hard drives', 'pen drives', 'wifi routers'],
                'tv & home entertainment': ['led tvs', 'smart tvs', 'streaming devices', 'projectors'],
                cameras: ['dslr cameras', 'mirrorless cameras', 'action cameras', 'cctv cameras', 'tripods'],
                wearables: ['smart watches', 'fitness bands', 'vr headsets'],
                gaming: ['consoles', 'game controllers', 'gaming accessories', 'video games'],
                'power & charging': ['power banks', 'wall chargers', 'extension boards', 'ups & stabilizers', 'car chargers'],
                'smart home': ['smart plugs', 'smart bulbs', 'video doorbells', 'smart locks'],
            },
            household: {
                'kitchen appliances': [
                    'espresso machines',
                    'coffee grinders',
                    'blenders & juicers',
                    'rice cookers',
                    'air fryers',
                    'electric kettles',
                    'microwave ovens',
                ],
                'home appliances': [
                    'refrigerators',
                    'washing machines',
                    'air conditioners',
                    'fans',
                    'water purifiers',
                    'air purifiers',
                    'vacuum cleaners',
                    'irons',
                ],
                'cookware & dining': ['non-stick cookware', 'cast iron cookware', 'pressure cookers', 'dinner sets', 'cutlery', 'water bottles & flasks'],
                furniture: ['sofas', 'beds', 'dining tables', 'chairs', 'wardrobes', 'shelves'],
                'home decor': ['wall art', 'clocks', 'curtains', 'rugs & carpets', 'vases', 'cushion covers'],
                'bedding & bath': ['bed sheets', 'pillows', 'blankets', 'towels', 'mattresses'],
                'cleaning supplies': ['laundry detergents', 'dishwashing', 'floor cleaners', 'toilet cleaners', 'brooms & mops', 'garbage bags'],
                'storage & organization': ['storage boxes', 'hangers', 'shoe racks', 'kitchen organizers'],
                lighting: ['led bulbs', 'tube lights', 'table lamps', 'ceiling lights', 'emergency lights'],
                'tools & hardware': ['hand tools', 'power tools', 'measuring tools', 'locks & latches'],
            },
            'sports-fitness': {
                'strength training': ['adjustable dumbbells', 'fixed dumbbells', 'barbells & plates', 'kettlebells', 'weight benches', 'resistance bands'],
                'cardio equipment': ['treadmills', 'exercise bikes', 'ellipticals', 'rowing machines', 'skipping ropes'],
                'yoga & fitness accessories': ['yoga mats', 'foam rollers', 'yoga blocks', 'ab wheels', 'gym gloves'],
                cricket: ['cricket bats', 'cricket balls', 'cricket pads & gloves', 'cricket helmets'],
                football: ['footballs', 'goalkeeper gloves', 'shin guards', 'football nets'],
                badminton: ['badminton rackets', 'shuttlecocks', 'badminton nets', 'racket bags'],
                'table tennis': ['table tennis bats', 'table tennis balls', 'table tennis tables', 'table tennis nets'],
                'outdoor & adventure': ['camping tents', 'sleeping bags', 'hiking backpacks', 'bicycles', 'bicycle helmets', 'swimming goggles'],
                'sports nutrition': ['protein powders', 'mass gainers', 'creatine', 'pre-workout', 'energy bars', 'vitamins & supplements'],
            },
            stationary: {
                'writing instruments': [
                    'ballpoint pens',
                    'gel pens',
                    'fountain pens',
                    'pencils',
                    'mechanical pencils',
                    'markers',
                    'highlighters',
                    'brush pens',
                ],
                'paper & notebooks': [
                    'notebooks',
                    'diaries & journals',
                    'writing pads',
                    'sticky notes',
                    'loose papers',
                    'graph papers',
                    'drawing papers',
                ],
                'office supplies': [
                    'staplers & staples',
                    'paper clips',
                    'binder clips',
                    'rubber bands',
                    'scissors',
                    'paper cutters',
                    'tape & dispensers',
                    'punch machines',
                ],
                'school supplies': [
                    'school bags',
                    'pencil cases',
                    'geometry boxes',
                    'erasers',
                    'sharpeners',
                    'rulers',
                    'color pencils',
                    'crayons',
                ],
                'art & craft supplies': [
                    'sketchbooks',
                    'drawing pencils',
                    'watercolor paints',
                    'acrylic paints',
                    'paint brushes',
                    'canvas boards',
                    'craft papers',
                    'glue & adhesives',
                ],
                'filing & organization': [
                    'file folders',
                    'ring binders',
                    'document holders',
                    'clipboards',
                    'paper organizers',
                    'desk organizers',
                ],
                'office machines': [
                    'calculators',
                    'laminating machines',
                    'paper shredders',
                    'label makers',
                ],
                'desk accessories': [
                    'pen holders',
                    'desk mats',
                    'bookends',
                    'calendar stands',
                    'letter trays',
                ],
            },
            'printing-packaging': {
                'printing paper & materials': [
                    'a4 paper',
                    'a3 paper',
                    'art paper',
                    'glossy paper',
                    'matte paper',
                    'sticker paper',
                    'photo paper',
                    'cardstock',
                ],
                'printing supplies': [
                    'printer ink',
                    'toner cartridges',
                    'printing ribbons',
                    'printing plates',
                    'sublimation paper',
                    'heat transfer paper',
                ],
                'business printing': [
                    'business cards',
                    'flyers',
                    'brochures',
                    'posters',
                    'letterheads',
                    'envelopes',
                    'catalogs',
                    'booklets',
                ],
                'labels & stickers': [
                    'product labels',
                    'barcode labels',
                    'shipping labels',
                    'custom stickers',
                    'roll labels',
                    'transparent stickers',
                ],
                'boxes & cartons': [
                    'corrugated boxes',
                    'shipping boxes',
                    'product boxes',
                    'gift boxes',
                    'food packaging boxes',
                    'mailer boxes',
                ],
                'bags & pouches': [
                    'paper bags',
                    'poly bags',
                    'ziplock bags',
                    'stand-up pouches',
                    'shopping bags',
                    'courier bags',
                ],
                'protective packaging': [
                    'bubble wrap',
                    'foam sheets',
                    'stretch films',
                    'packing tapes',
                    'packing peanuts',
                    'air cushion packaging',
                ],
                'food & beverage packaging': [
                    'food containers',
                    'paper cups',
                    'plastic cups',
                    'paper plates',
                    'takeaway boxes',
                    'aluminium foil containers',
                ],
                'packaging accessories': [
                    'gift wrapping paper',
                    'ribbons & bows',
                    'packing strings',
                    'sealing stickers',
                    'product tags',
                    'hang tags',
                ],
            },
        },
    },
];


export interface CategorySection {
    key: string;
    label: string;
    demography: CategoryDemography;

    categories?: string[];
}

export const CATEGORY_SECTIONS: CategorySection[] = [
    { key: 'womens', label: "Women's", demography: 'womens' },
    { key: 'mens', label: "Men's", demography: 'mens' },
    { key: 'kids', label: 'Kids & Baby', demography: 'kids' },
    { key: 'grocery', label: 'Grocery', demography: 'general', categories: ['grocery'] },
    { key: 'electronics', label: 'Electronics', demography: 'general', categories: ['electronics'] },
    { key: 'household', label: 'Household', demography: 'general', categories: ['household'] },
    { key: 'sports', label: 'Sports & Fitness', demography: 'mens', categories: ['sports-fitness'] },
    { key: 'hair-care', label: 'Hair Care', demography: 'womens', categories: ['hair-care'] },
    { key: 'stationary', label: 'Stationary', demography: 'general', categories: ['stationary'] },
    { key: 'printing-packaging', label: 'printing & packaging', demography: 'general', categories: ['printing-packaging'] },
];


export const slugify = (s: string) =>
    s
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/'/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

export const getCategoryDoc = (demography: CategoryDemography) => CATEGORY_DOCS.find((d) => d.demography === demography);

export const listCategories = (demography: CategoryDemography) => Object.keys(getCategoryDoc(demography)?.categories ?? {});

export const listSubCategories = (demography: CategoryDemography, category: string) =>
    Object.keys(getCategoryDoc(demography)?.categories[category] ?? {});

export const listTypes = (demography: CategoryDemography, category: string, subCategory: string) =>
    getCategoryDoc(demography)?.categories[category]?.[subCategory] ?? [];

/** Ekta section-er (jemon "Kids & Baby") puro category tree */
export const getSectionTree = (section: CategorySection): Record<string, SubCategoryTree> => {
    const all = getCategoryDoc(section.demography)?.categories ?? {};
    if (!section.categories) return all;
    return Object.fromEntries(section.categories.filter((c) => c in all).map((c) => [c, all[c]]));
};

export interface CategoryPath {
    demography: CategoryDemography;
    category: string;
    subCategory: string;
    type: string;
}

/** Puro tree-ke flat list kore (DB seed / search / sitemap-er jonno) */
export const flattenCategories = (): CategoryPath[] =>
    CATEGORY_DOCS.flatMap((doc) =>
        Object.entries(doc.categories).flatMap(([category, subs]) =>
            Object.entries(subs).flatMap(([subCategory, types]) => types.map((type) => ({ demography: doc.demography, category, subCategory, type }))),
        ),
    );

/** Product-er (demography, category, subCategory, type) taxonomy-te ache kina */
export const isValidCategoryPath = (p: { demography?: string; category: string; subCategory?: string; type?: string }) => {
    const demography = (
        p.demography === 'mens' || p.demography === 'womens' || p.demography === 'kids' ? p.demography : 'general'
    ) as CategoryDemography;
    const subs = getCategoryDoc(demography)?.categories[p.category];
    if (!subs) return false;
    if (!p.subCategory) return true;
    const types = subs[p.subCategory];
    if (!types) return false;
    return !p.type || types.includes(p.type);
};