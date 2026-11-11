// Drawer / modal open-close state (cart, saved, search, sign-in, checkout).
// Eta "shared singleton": file-ta duibar import hoye gele, ba purono event-based
// version-er sathe mishe gele-o shobai ek-i state dekhe. Tai Navbar theke open korle
// drawer-o khulbe.
export type UiPanel = 'cart' | 'wishlist' | 'search' | 'signin' | 'checkout';

const EVENT = 'bait:panel'; // purono event-based code-er sathe compatible

type Store = { state: Record<UiPanel, boolean>; listeners: Set<() => void>; bound: boolean };
const KEY = '__bait_ui_panels__';
const g = globalThis as unknown as Record<string, Store | undefined>;

if (!g[KEY]) {
    g[KEY] = {
        state: { cart: false, wishlist: false, search: false, signin: false, checkout: false },
        listeners: new Set(),
        bound: false,
    };
}
const store = g[KEY] as Store;

const apply = (name: UiPanel, open: boolean): boolean => {
    if (store.state[name] === open) return false;
    store.state[name] = open;
    store.listeners.forEach((l) => l());
    return true;
};

// Je kono jaygay theke window event ashle (purono setPanel) state update hobe
if (typeof window !== 'undefined' && !store.bound) {
    store.bound = true;
    window.addEventListener(EVENT, (e: Event) => {
        const d = (e as CustomEvent).detail as { name: UiPanel; open: boolean } | undefined;
        if (d && d.name in store.state) apply(d.name, !!d.open);
    });
}

export const getPanel = (name: UiPanel): boolean => store.state[name];

export const setPanel = (name: UiPanel, open: boolean) => {
    if (apply(name, open) && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(EVENT, { detail: { name, open } }));
    }
};
export const openPanel = (name: UiPanel) => setPanel(name, true);
export const closePanel = (name: UiPanel) => setPanel(name, false);

export const subscribePanels = (cb: () => void) => {
    store.listeners.add(cb);
    return () => {
        store.listeners.delete(cb);
    };
};

// purono API (kono jaygay use thakle bhenge na jay)
export const subscribePanel = (name: UiPanel, cb: (open: boolean) => void) =>
    subscribePanels(() => cb(store.state[name]));