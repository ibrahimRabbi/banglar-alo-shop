import { baseApi } from "../../baseApi";

export const shippingApi = baseApi.injectEndpoints({

    endpoints: (builder) => ({
        addAddress: builder.mutation({
            query: (data) => {
                return {
                    url: '/shipping-details/create-details',
                    method: 'POST',
                    body: data
                }
            }
        }),
        deleteAddress: builder.mutation({
            query: (id) => {
                return {
                    url: `/shipping-details/delete-details/${id}`,
                    method: 'DELETE'
                }
            }
        }),
        getAddress: builder.query({
            query: () => {
                return {
                    url: '/shipping-details/get-details',
                    method: 'GET'
                }
            }
        })

    }),
    overrideExisting: true,
})

export const { useAddAddressMutation, useDeleteAddressMutation, useGetAddressQuery } = shippingApi