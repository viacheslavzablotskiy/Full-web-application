import { createAction, createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";


export interface Comment {
    id: number,
    postId: number,
    userId: number,
    message: string,
    createdAt: string,
}

export type CreateNewComment = Pick<Comment, 'message' | 'postId' | 'userId'>
export type UpdateComment = Pick<Comment, 'id' | 'message'>

export const CommentAdapter = createEntityAdapter({
    selectId: (comment: Comment) => comment.id,
    sortComparer: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
})

export const extraCreateNewComment = createAction<CreateNewComment>('comments/extraCreateNewComment')
export const extraUpdateComment = createAction<UpdateComment>('comments/extraUpdateComment')
export const extraRemoveCommetnById = createAction<{commentId: number, postId: number}>('comments/extraRemoveCommetnById')
export const extraRemoveCommentsMany = createAction<{commentsIds: number[]}>('comments/extraRemoveCommentsMany')


export const CommentSlice = createSlice({
    name: 'comments',
    initialState: CommentAdapter.getInitialState(),
    reducers: {
        addNewComment: CommentAdapter.addOne,
        setAllComments: CommentAdapter.setAll,
        clearComments: CommentAdapter.removeAll,
        updateComment: (state, action: PayloadAction<{id: number, message: string}>) => {
            CommentAdapter.updateOne(state, {
                id: action.payload.id,
                changes: {
                    message: action.payload.message
                }
            })
        },
        removeCommentsById: (state, action: PayloadAction<{commentId: number, postId: number}>) => {
                CommentAdapter.removeOne(state, action.payload.commentId)
        },
        removeCommentsAfDethPost: (state, action: PayloadAction<{commentsId: number[]}>) => {
            CommentAdapter.removeMany(state, action.payload.commentsId)
        }
    },
    extraReducers: builder => {
        builder.addCase(extraCreateNewComment, (state, action) => {}),
        builder.addCase(extraUpdateComment, (state, action) => {}),
        builder.addCase(removeCommentsAfDethPost, (state, acition) => {}),
        builder.addCase(removeCommentsById, (state, action) => {})
    }
})


export default CommentSlice.reducer

export const { addNewComment, setAllComments, removeCommentsAfDethPost, removeCommentsById, updateComment, clearComments} = CommentSlice.actions

export type RootActionExtraComments = ReturnType<typeof extraCreateNewComment> | ReturnType<typeof extraUpdateComment> | ReturnType<typeof extraRemoveCommetnById> |
ReturnType<typeof extraRemoveCommentsMany>

export type RootActionComments = ReturnType<typeof CommentSlice.actions[keyof typeof CommentSlice.actions]> | RootActionExtraComments

export const getAllCommentsSelector = CommentAdapter.getSelectors(
    (state: RootState) => state.comments
)