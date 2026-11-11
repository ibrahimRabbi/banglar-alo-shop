import { CartItem } from '@/types';
import { createLocalStore } from './Localstore';  
import { showToast } from './Toast';
import { openPanel } from './Uipanal';

const EMPTY: CartItem[] = [];
export const cartStore = createLocalStore<CartItem[]>('guestCart', EMPTY);

export const addToCart = (item: Omit<CartItem, 'quantity'>, qty = 1) => {
    const cart = [...cartStore.get()];
    const idx = cart.findIndex((c) => c.productId === item.productId && c.color === item.color && c.size === item.size);
    if (idx !== -1) cart[idx] = { ...cart[idx], quantity: cart[idx].quantity + qty };
    else cart.push({ ...item, quantity: qty });
    cartStore.set(cart); // localStorage ('guestCart') e save
    openPanel('cart'); // save hoyar por cart drawer automatic khule
};

export const updateCartQuantity = (index: number, delta: number) => {
    const cart = cartStore.get();
    const target = cart[index];
    if (!target) return;
    const next = target.quantity + delta;
    if (next <= 0) return cartStore.set(cart.filter((_, i) => i !== index));
    cartStore.set(cart.map((c, i) => (i === index ? { ...c, quantity: next } : c)));
};

export const removeFromCart = (index: number) => {
    cartStore.set(cartStore.get().filter((_, i) => i !== index));
    showToast('Removed from bag.', 'info');
};

export const clearCart = () => cartStore.set([]);

export const summarizeCart = (items: CartItem[]) => {
    const count = items.reduce((a, i) => a + i.quantity, 0);
    const subtotal = items.reduce((a, i) => a + i.price * i.quantity, 0);
    const deliveryCharge = subtotal > 3000 || subtotal === 0 ? 0 : 120;
    return { count, subtotal, deliveryCharge };
};