import { baseApi } from "../../baseApi";

export const cartApi = baseApi.injectEndpoints({

  endpoints: (builder) => ({

    getCart: builder.query({
        query: () => "/cart/get-cart",
        providesTags: ["Cart"],
    }),

    addToCart: builder.mutation({
        query: (product) => {
            return {
                url: "/cart/add-to-cart",
                method: "POST",
                body: product,
            };
        },
        invalidatesTags: ["Cart"],
    }),

    updateCartItem: builder.mutation({
        query: ({ id, quantity }) => ({
            url: `/cart/update-cart/${id}`,
            method: "PATCH",
            body: { quantity },
        }),
        invalidatesTags: ["Cart"],
    }),

    removeFromCart: builder.mutation({
        query: (id) => ({
            url: `/cart/${id}`,
            method: "DELETE",   
        }),
        invalidatesTags: ["Cart"],
    }),
  }),
});

export const { useGetCartQuery, useAddToCartMutation, useUpdateCartItemMutation, useRemoveFromCartMutation } = cartApi;