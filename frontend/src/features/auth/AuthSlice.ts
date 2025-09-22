import { createSlice, type PayloadAction } from "@reduxjs/toolkit"


interface CurrentAuthUser {
    login: string | null
}


const initialState: CurrentAuthUser = {
    login: null
}


const AuthSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        LogInUser(state, action: PayloadAction<CurrentAuthUser>) {
            state.login = action.payload.login;
        },
        LogOutUser(state) {
            state.login = null;
        }
    }
})

export default AuthSlice.reducer

export const { LogInUser, LogOutUser } = AuthSlice.actions 