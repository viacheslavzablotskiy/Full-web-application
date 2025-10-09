import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { NewCreationUser, User } from "../features/users/UserSlice";

export const ApiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000/', 
        credentials: 'include'
    },),
    tagTypes: ['User', 'Post', 'Comment'],
    endpoints: builder => ({
        loginUser: builder.mutation<{login: string, id: number}, NewCreationUser>({
            query: (credentials) => ({
                url: 'auth/login',
                method: 'POST',
                body: credentials,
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
        }),
        getAllUsers: builder.query<User[], void>({
            query: () => 'users', providesTags: ['User']
        })
    })
})


export const {useLoginUserMutation, useCreateUserMutation, useLogoutUserMutation, useGetAllUsersQuery} = ApiSlice;