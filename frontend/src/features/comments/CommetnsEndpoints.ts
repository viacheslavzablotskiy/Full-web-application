import { ApiSlice } from "../../app/apiSlice";
import type { Comment } from "./CommentSlice";


const CommetnsCommetns = ApiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getAllComments: builder.query<Comment[], void>({
            query: () => 'comments', providesTags: ['Comment']
        })
    })
})


export const {useLazyGetAllCommentsQuery} = CommetnsCommetns