import { combineReducers } from "@reduxjs/toolkit";
import AuthReduser from '../features/auth/AuthSlice'
import { ApiSlice } from "./apiSlice";


export const rootReduser = combineReducers({
    auth: AuthReduser,
    [ApiSlice.reducerPath]: ApiSlice.reducer,
})


