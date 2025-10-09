import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { createEntityAdapter } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

export interface User {
    id: number,
    login: string,
    email: string,
    password: string,
    phone?: string,
    age?: number,
    hobby?: string,
    about?: string
}


export type NewCreationUser = Pick<User, 'login' | 'email' | 'password'>



export const UserAdapter = createEntityAdapter({
    selectId: (user: User) => user.id,
    sortComparer: (a, b) => a.login.localeCompare(b.login)
})

export const UserSlice = createSlice({
    name: 'users',
    initialState: UserAdapter.getInitialState(),
    reducers: {
        addNewUser: UserAdapter.addOne,
        setAllUsers: UserAdapter.setAll,
        clearUsers: UserAdapter.removeAll,
        removeUser(state, action: PayloadAction<{id: number}>) {
            UserAdapter.removeOne(state, action.payload.id)
        },
    }
})


export default UserSlice.reducer

export const {addNewUser, removeUser, setAllUsers} = UserSlice.actions

export const getAllUserSelector = UserAdapter.getSelectors(
    (state: RootState) => state.users
)