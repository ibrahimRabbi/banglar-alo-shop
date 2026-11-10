import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BuyNowState {
    productId: string | null;
    color: string | null;
    size: string | null;
    price: number;
    shipping: number;
    tax: number;
    subTotal: number;
    totalAmount: number;
    quantity: number;
}

const initialState: BuyNowState = {
    productId: null,
    color: null,
    size: null,
    price: 0,
    shipping: 70,
    tax: 0,
    subTotal: 0,
    totalAmount: 0,
    quantity: 1,
};

const buyNowSlice = createSlice({
    name: 'buyNow',
    initialState,
    reducers: {
        setBuyNowSelection: (
            state,
            action: PayloadAction<{
                productId: string;
                color: string;
                size: string;
                price: number;
                quantity: number;
            }>
        ) => {
            state.productId = action.payload.productId;
            state.color = action.payload.color;
            state.size = action.payload.size;
            state.price = action.payload.price;
            state.quantity = action.payload.quantity;
        },

        calculateBuyNowTotals: (
            state,
            action: PayloadAction<{ shipping: number }>
        ) => {
            const shipping = action.payload.shipping;
            const tax = 0;
            const subtotal = state.price * state.quantity; // ✅ quantity দিয়ে price গুণ
            const totalAmount = subtotal + shipping + tax;

            state.shipping = shipping;
            state.tax = tax;
            state.subTotal = subtotal
            state.totalAmount = totalAmount;
        },

        clearBuyNowSelection: (state) => {
            state.productId = null;
            state.color = null;
            state.size = null;
            state.price = 0;
            state.shipping = 0;
            state.tax = 0;
            state.totalAmount = 0;
            state.quantity = 1; // ✅ clear এ quantity reset
        },
    },
});

export const { setBuyNowSelection, calculateBuyNowTotals, clearBuyNowSelection } = buyNowSlice.actions;
export const buyNowReducer = buyNowSlice.reducer;