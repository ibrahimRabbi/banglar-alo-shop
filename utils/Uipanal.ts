// Drawer / modal open-close: Navbar theke cart, wishlist, search, sign-in kholar jonno.
export type UiPanel = 'cart' | 'wishlist' | 'search' | 'signin' | 'checkout';
const EVENT = 'bait:panel';

export const setPanel = (name: UiPanel, open: boolean) => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent(EVENT, { detail: { name, open } }));
};
export const openPanel = (name: UiPanel) => setPanel(name, true);
export const closePanel = (name: UiPanel) => setPanel(name, false);

export const subscribePanel = (name: UiPanel, cb: (open: boolean) => void) => {
    const handler = (e: Event) => {
        const d = (e as CustomEvent).detail as { name: UiPanel; open: boolean };
        if (d.name === name) cb(d.open);
    };
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
};