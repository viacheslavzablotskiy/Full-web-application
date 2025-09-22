import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { NewCreationUser } from "../features/users/UserSlice";

export const ApiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000/'}),
    tagTypes: ['User', 'Post'],
    endpoints: builder => ({
        loginUser: builder.mutation<{login: string}, NewCreationUser>({
            query: (credentials) => ({
                url: 'auth/login',
                method: 'POST',
                body: credentials,
                credentials: 'include'
            })
        }),
        createUser: builder.mutation<void, NewCreationUser>({
            query: (body) => ({
                url: 'auth/signup',
                method: 'POST',
                body: body,
            }), invalidatesTags: ['User']
        }),

        logoutUser: builder.mutation<void, void>({
            query: () => ({
                url: 'auth/logout',
                method: 'POST',
                credentials: 'include',
            })
        })
    })
})


export const {useLoginUserMutation, useCreateUserMutation, useLogoutUserMutation} = ApiSlice;