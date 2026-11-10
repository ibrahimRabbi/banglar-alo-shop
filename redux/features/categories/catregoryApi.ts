import { baseApi } from "../../baseApi";

export const categoryApi = baseApi.injectEndpoints({

    endpoints: (builder) => ({
        getAllcategory: builder.query({
            query: () => {
                return {
                    url: '/category/get-all-category',
                    method: 'GET',
                }
            }
        }),
        getSingleCategory: builder.query({
            query: (id) => {
                return {
                    url: `/category/get-single-category/${id}`,
                    method: 'GET',
                }
            }
        }),

    }),
    overrideExisting: true,
})

export const { useGetAllcategoryQuery, useGetSingleCategoryQuery } = categoryApi