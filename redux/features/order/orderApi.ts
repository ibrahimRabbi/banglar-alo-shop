import { get } from "http";
import { baseApi } from "../../baseApi";

export const orderApi = baseApi.injectEndpoints({

    endpoints: (builder) => ({
        
        createOrder: builder.mutation({
            query: (data) => {
                return {
                    url: `/order/create`,
                    method: 'POST',
                    body : data 
                }
            }
        }),

        getOrder: builder.query({
            query: () => {
                return {
                    url: `/order/my-orders`,
                    method: 'GET',
                }
            }
        }),

         getSingleOrder: builder.query({
            query: (id) => {
                return {
                    url: `/order/get-single-order/${id}`,
                    method: 'GET',
                }
            }
        }),

         

    }),
    overrideExisting: true,
})

export const {  useCreateOrderMutation, useGetOrderQuery, useGetSingleOrderQuery } = orderApi