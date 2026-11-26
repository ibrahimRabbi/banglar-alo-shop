import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { getCookie } from 'cookies-next'

export const baseApi = createApi({
    reducerPath: 'baseApi',
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_URL,
        credentials: 'include',
        prepareHeaders: (headers) => {
            const token = getCookie('token')    
            if (token) {
                headers.set('Authorization', `Bearer ${token}`)
            }
            return headers 
        }
    }),
    tagTypes: ['Product', 'ShippingDetails', 'Cart', 'banner'],
    endpoints: (builder) => ({

    }),
})
 
