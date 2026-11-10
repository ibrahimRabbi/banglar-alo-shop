import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from './baseApi'
import { shippingSlice } from './features/shipping-details/shippingSlice'
import { buyNowReducer } from './features/buyNow/buyNowSlice'
import { quantitySlice } from './features/cart/cartSlice'

export const store = configureStore({
    reducer: {
        shipping: shippingSlice.reducer,
        quantity : quantitySlice.reducer,
        buyNow: buyNowReducer,
        [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(baseApi.middleware)
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch