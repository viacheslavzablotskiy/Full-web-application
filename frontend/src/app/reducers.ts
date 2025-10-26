import { combineReducers } from "@reduxjs/toolkit";
import AuthReduser from '../features/auth/AuthSlice'
import { ApiSlice } from "./apiSlice";
import PostReduser from '../features/posts/PostSlice'
import UsersReduser from '../features/users/UserSlice'
import CommentReduser from '../features/comments/CommentSlice'

import type { RootActionComments } from "../features/comments/CommentSlice"; 
import type { RootActionPost } from "../features/posts/PostSlice";
import type { RootActionAuth } from "../features/auth/AuthSlice";
import type { RootActionUser } from "../features/users/UserSlice";


export const rootReduser = combineReducers({
    auth: AuthReduser,
    posts: PostReduser,
    users: UsersReduser,
    comments: CommentReduser,
    [ApiSlice.reducerPath]: ApiSlice.reducer,
})



export type RootStateRedusers = ReturnType<typeof rootReduser>

export type RootAction = RootActionComments | RootActionPost | RootActionAuth | RootActionUser