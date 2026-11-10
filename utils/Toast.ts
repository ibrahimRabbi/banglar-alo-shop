export type ToastType = 'success' | 'error' | 'info';
export const TOAST_EVENT = 'bait:toast';

export const showToast = (text: string, type: ToastType = 'success') => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { text, type } }));
};