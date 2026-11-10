import { WishlistItem } from '@/types';
import { createLocalStore } from './Localstore';
import { showToast } from './Toast';

const EMPTY: WishlistItem[] = [];
export const wishlistStore = createLocalStore<WishlistItem[]>('guestWishlist', EMPTY);

export const isInWishlist = (id: string) => wishlistStore.get().some((i:any) => i._id === id);

/** true = add holo, false = remove holo */
export const toggleWishlist = (item: WishlistItem): boolean => {
    const list = wishlistStore.get();
    if (list.some((i:any) => i._id === item._id)) {
        wishlistStore.set(list.filter((i) => i._id !== item._id));
        showToast('Removed from wishlist.', 'info');
        return false;
    }
    wishlistStore.set([...list, item]);
    showToast('Saved to wishlist!', 'success');
    return true;
};