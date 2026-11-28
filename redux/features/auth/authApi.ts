 
import { baseApi } from "../../baseApi"




export const authApi = baseApi.injectEndpoints({

    endpoints: (builder) => ({

        savedProducts: builder.mutation({
            query: (data) => {
                return {
                    url: `/user/saved-products`,
                    method: 'PATCH',
                    body: data
                }
            }
        }),
        removeSavedProducts: builder.mutation({
            query: (data) => {
                return {
                    url: `/user/remove-saved-products`,
                    method: 'PATCH',
                    body: data
                }
            }
        }),
        getSavedProducts: builder.query({
            query: () => {
                return {
                    url: `/user/get-saved-products`,
                    method: 'GET',
                }
            }
        }),

        getMyProfile: builder.query({
            query: () => {
                return {
                    url: `/auth/get-my-profile`,
                    method: 'GET',
                }
            }
        }),
        checkEmail: builder.mutation({
            query: (data) => ({
                url: '/auth/check-email',
                method: 'POST',
                body: data,
            }),
        }),
       signUp: builder.mutation({
            query: (data) => {
                return {
                    url: `/user/create-user`,
                    method: 'POST',
                    body: data
                }
            }
        }),
       verifyEmail: builder.mutation({
            query: (data) => {
                return {
                    url: `/user/verify-sign-up`,
                    method: 'POST',
                    body: data
                }
            }
        }),
        forgetPassword: builder.mutation({
            query: (data) => {
                return {
                    url: `/auth/forget-password`,
                    method: 'POST',
                    body: data
                }
            }
        }),
        verifyForgetPasswordOtp: builder.mutation({
            query: (data) => {
                return {
                    url: `/auth/verify-otp`,
                    method: 'POST',
                    body: data
                }
            }
        }),
        resetPassword: builder.mutation({
            query: (data) => {
                return {
                    url: `/auth/reset-password`,
                    method: 'PATCH',
                    body: data
                }
            }
        }),


    }),
    overrideExisting: true,
})

export const { useSavedProductsMutation, useRemoveSavedProductsMutation, useGetMyProfileQuery, useGetSavedProductsQuery,useCheckEmailMutation, useSignUpMutation, useVerifyEmailMutation, useForgetPasswordMutation, useVerifyForgetPasswordOtpMutation, useResetPasswordMutation } = authApi