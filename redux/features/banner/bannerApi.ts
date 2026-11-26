import { baseApi } from "../../baseApi";

export const bannerApi = baseApi.injectEndpoints({

    endpoints: (builder) => ({

        getAllBanners: builder.query({
            query: () => {
                return {
                    url: "/banner/get-banner",
                    method: "GET",
                }
            },
            providesTags: ['banner']

        })

    }),
    overrideExisting: true,
})

export const { useGetAllBannersQuery } = bannerApi