import { ApiSlice } from "../../app/apiSlice";
import type {Post } from "./PostSlice";


const postApi = ApiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getAllposts: builder.query<Post[], void>({
            query: () => ({
                url: 'posts',
                credentials: 'include'
            }), providesTags: ['Post']
        }),
        getUrlImage: builder.mutation<{path: string}, File>({
            query: image => {
                const formData = new FormData()
                formData.append('image', image)

                return {
                    url: 'image',
                    method: 'POST',
                    body: formData
                }
            }
        }),
        deleteAllLikesUnderPost: builder.mutation<string, number>({
            query: postId => {

                return {
                    url: 'deleteAllLikes',
                    method: 'POST',
                    body: postId
                }
            }
        })
    })
})


export const {useLazyGetAllpostsQuery, useGetUrlImageMutation, useDeleteAllLikesUnderPostMutation} = postApi