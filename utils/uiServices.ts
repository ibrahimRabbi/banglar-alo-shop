// Drawer / modal open-close state. Event na, shorashori ekta choto store.
// Tai drawer pore mount holeo state thik thake, ar kono import chhara self-contained.
export type UiPanel = 'cart' | 'wishlist' | 'search' | 'signin' | 'checkout';

const state: Record<UiPanel, boolean> = {
    cart: false,
    wishlist: false,
    search: false,
    signin: false,
    checkout: false,
};
const listeners = new Set<() => void>();

export const getPanel = (name: UiPanel): boolean => state[name];

export const setPanel = (name: UiPanel, open: boolean) => {
    if (state[name] === open) return;
    state[name] = open;
    listeners.forEach((l) => l());
};
export const openPanel = (name: UiPanel) => setPanel(name, true);
export const closePanel = (name: UiPanel) => setPanel(name, false);

export const subscribePanels = (cb: () => void) => {
    listeners.add(cb);
    return () => {
        listeners.delete(cb);
    };
};

// purono API (kono jaygay use thakle bhenge na jay)
export const subscribePanel = (name: UiPanel, cb: (open: boolean) => void) =>
    subscribePanels(() => cb(state[name]));