import { createAction, createEntityAdapter, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"
import type { Comment } from "../comments/CommentSlice"

export interface Post {
    id: number,
    title: string,
    description: string,
    image: string,
    likeCount: number,
    commentsCount: number,
    userId: number,
    createdAt: string,
    isLiked: boolean
}

export type UpdatePostType = Pick<Post, 'id' | 'title' | 'description' | 'image'>


export const extraCreateNewPost = createAction<{title: string, description: string, image: string, userId: number}>("posts/ExtraCreateNewPost")
export const extraUpdatePost = createAction<UpdatePostType>('posts/ExtraUpdatePost')
export const extraRemovePost = createAction<{postId: number}>('posts/extraRemovePost')
export const extraAddLikePost = createAction<{postId: number, userId: number}>('posts/extraAddLikePost')
export const extraRemoveLikePost = createAction<{postId: number, userId: number}>('posts/extraRemoveLikePost')
export const extraAddNewCommetnsPost = createAction<{id: number}>('posts/extraAddNewCommetnsPost')
export const extraRemoveCommentPost = createAction<{id: number}>('posts/extraRemoveCommentPost')

export const PostAdapater =  createEntityAdapter({
    selectId: (post: Post) => post.id,
    sortComparer: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
})

export const PostSlice = createSlice({
    name: 'posts',
    initialState: PostAdapater.getInitialState(),
    reducers: {
        postNewAdd: PostAdapater.addOne,
        setAllPost: PostAdapater.setAll,
        clearPosts: PostAdapater.removeAll,
        addLike(state, action: PayloadAction<{userId: number, postId: number, authUserId: number}>) {
            const currentPost = state.entities[action.payload.postId]
            console.log(action.payload.userId);
            console.log(action.payload.authUserId);
            
            if (currentPost) {
                currentPost.likeCount += 1
                if (action.payload.userId === action.payload.authUserId) {
                    currentPost.isLiked = true
                }
            }
            
        },
        removeLike(state, action: PayloadAction<{userId: number, postId: number, authUserId: number}>) {
            const currentPost = state.entities[action.payload.postId]
            if (currentPost) {
                currentPost.likeCount -= 1
                if (action.payload.userId === action.payload.authUserId) {
                    currentPost.isLiked = false
                }
            }
        },
        addComment(state, action: PayloadAction<Comment>) {
            console.log(action.payload);
            
            const currentPost = state.entities[action.payload.postId]
            console.log(currentPost);
            
            if (currentPost) {
                currentPost.commentsCount += 1
            }
        },
        removeComment(state, action: PayloadAction<{commentId: number, postId: number}>) {
            const currentPost = state.entities[action.payload.postId]
            if (currentPost) {
                currentPost.commentsCount -= 1
            }
        },
        updatePost(state, action: PayloadAction<UpdatePostType>) {
            PostAdapater.updateOne(state, {
                id: action.payload.id,
                changes: {
                    title: action.payload.title,
                    description: action.payload.description,
                    image: action.payload.image
                }
            })
        },
        removePost(state, action: PayloadAction<{postId: number}>) {
            PostAdapater.removeOne(state, action.payload.postId)
        }
    },
    extraReducers: builder => {
        builder.addCase(extraCreateNewPost, (state, action) => {}),
        builder.addCase(extraUpdatePost, (state, action) => {}),
        builder.addCase(extraRemovePost, (state, action) => {})
        builder.addCase(extraAddLikePost, (state, action) => {}),
        builder.addCase(extraRemoveLikePost, (state, action) => {}),
        builder.addCase(extraAddNewCommetnsPost, (state, action) => {})
        builder.addCase(extraRemoveCommentPost, (state, action) => {})
    }
    
})

export default PostSlice.reducer

export const {postNewAdd, addLike, addComment, removeComment, removeLike, removePost, setAllPost, updatePost, clearPosts} = PostSlice.actions

export type RootExtraActionPost = ReturnType<typeof extraCreateNewPost> | ReturnType<typeof extraUpdatePost> |
 ReturnType<typeof extraRemovePost> | ReturnType<typeof extraAddLikePost> | ReturnType<typeof extraRemoveLikePost> |
 ReturnType<typeof extraAddNewCommetnsPost> | ReturnType<typeof extraRemoveCommentPost>

export type RootActionPost = ReturnType<typeof PostSlice.actions[keyof typeof PostSlice.actions]> | RootExtraActionPost

export const postsSelector = PostAdapater.getSelectors(
    (state: RootState) => state.posts
)