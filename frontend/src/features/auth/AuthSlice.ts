import { createSlice, type PayloadAction } from "@reduxjs/toolkit"


interface CurrentAuthUser {
    login: string | null
    id: number | null
}


const initialState: CurrentAuthUser = {
    login: null,
    id: null,
}


const AuthSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        LogInUser(state, action: PayloadAction<CurrentAuthUser>) {
            state.login = action.payload.login;
            state.id = action.payload.id
        },
        LogOutUser(state) {
            state.login = null;
            state.id = null;
        }
    }
})

export default AuthSlice.reducer

export const { LogInUser, LogOutUser } = AuthSlice.actions 

export type RootActionAuth = ReturnType<typeof AuthSlice.actions[keyof typeof AuthSlice.actions]>