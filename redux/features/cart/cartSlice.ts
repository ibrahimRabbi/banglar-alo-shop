import { createSlice } from "@reduxjs/toolkit";

const initialState  = {
   quantity: 1
}

export const quantitySlice = createSlice({
    name: 'quantity',
    initialState,
    reducers: {
        increment: (state) => {
            if (state.quantity > 9) {
                state.quantity = 10
            } else {
                state.quantity = state.quantity + 1
            }
        },

        dicrement: (state) => {
            if (state.quantity <= 1) {
                state.quantity = 1
            } else {
                state.quantity = state.quantity - 1
            }
        },

        resetQuantity: (state, payload) => {
            state.quantity = payload.payload
        }

    }

})

export const { increment, dicrement, resetQuantity } = quantitySlice.actions

export default quantitySlice.reducer