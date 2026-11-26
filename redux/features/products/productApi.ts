import { baseApi } from "../../baseApi";

export const productApi = baseApi.injectEndpoints({

    endpoints: (builder) => ({
        
        getAllProduct: builder.query({
            query: (queryObject) => {
                return {
                    url: `/product/get-product`,
                    method: 'GET',
                    params: queryObject
                }
            }
        }),

        searchProduct: builder.query({
            query: (queryObject) => {
                return {
                    url: `/product/search-product`,
                    method: 'GET',
                    params: queryObject
                }
            }
        }),

        getSingleProduct: builder.query({
            query: (id) => {
                return {
                    url: `/product/get-single-product/${id}`,
                    method: 'GET'
                }
            }
        }),

        getFeaturesProduct: builder.query({
            query: (id) => {
                return {
                    url: `/product/features-product`,
                    method: 'GET'
                }
            }
        }),

        megaOffer: builder.query({
            query: (id) => {
                return {
                    url: `/product/mega-offer`,
                    method: 'GET'
                }
            }
        })

    }),
    overrideExisting: true,
})

export const { useGetAllProductQuery,useGetSingleProductQuery, useSearchProductQuery, useGetFeaturesProductQuery, useMegaOfferQuery } = productApi