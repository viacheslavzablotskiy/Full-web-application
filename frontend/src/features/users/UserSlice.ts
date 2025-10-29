import { createAction, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { createEntityAdapter } from "@reduxjs/toolkit"
import type { RootState } from "../../app/store"

export interface User {
    id: number,
    login: string,
    email: string,
    password: string,
    image: string,
    phone?: string,
    age?: number,
    hobby?: string,
    about?: string
}


export type NewCreationUser = Pick<User, 'login' | 'email' | 'password'>

export type EditUser = Pick<User, 'id' | 'login' | 'email' | 'image'>

export type EditPerosnalDataUser = Pick<User, 'hobby' | 'about' | 'age'>


export const extraEditProfile = createAction<EditUser>('users/extraEditProfile')
export const extraUpdateProfile = createAction<{id: number, data: Partial<Omit<EditUser, 'id'>>}>('users/extraUpdateProfile')
export const extraUpdatePersonalData = createAction<{id: number, data: EditPerosnalDataUser}>('users/extraUpdatePersonalData')
export const extraChangePhone = createAction<{id: number, phone: string}>('users/extraChangePhone')
export const extraUpdateSomeData = createAction<{userId: number, data: Partial<Omit<User, 'id'>>}>('users/extraUpdateSomeData')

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
        updateCurrentUser(state, action: PayloadAction<EditUser>) {
            UserAdapter.updateOne(state,{
                id: action.payload.id,
                changes: {
                    login: action.payload.login,
                    email: action.payload.email,
                    image: action.payload.image
                }
            })
        },
        changePhone(state, action: PayloadAction<{phone: string, userId: number}>) {
            UserAdapter.updateOne(state, {
                id: action.payload.userId,
                changes: {
                    phone: action.payload.phone
                }
            })
        },
        /// FOR PLAIN INTERFACE THIS IS MOST BETTER CHOISE, ONE MORE TIME IF WE DONT HAVE SOME NESTING
        updateSomeFieldsOrData(state, action: PayloadAction<{userId: number, data: Partial<Omit<User, 'id'>>}>) {
            const {userId, data} = action.payload
            console.log(userId);
            console.log(data);
            
            
            UserAdapter.updateOne(state, {
                id: userId,
                changes: data
            })
        }
    },
    extraReducers: builder => {
        builder.addCase(extraEditProfile, (state, action) => {}),
        builder.addCase(extraUpdateProfile, (state, action) => {}),
        builder.addCase(extraChangePhone, (state, action) => {}),
        builder.addCase(extraUpdateSomeData, (state, action) => {})
        
        
    }
})

export default UserSlice.reducer

export const {addNewUser, removeUser, setAllUsers, updateCurrentUser, changePhone, updateSomeFieldsOrData, clearUsers} = UserSlice.actions

export const getAllUserSelector = UserAdapter.getSelectors(
    (state: RootState) => state.users
)

export type MainUserAtction = ReturnType<typeof UserSlice.actions[keyof typeof UserSlice.actions]>

export type RootActionUser = ReturnType<typeof extraEditProfile> | ReturnType<typeof extraChangePhone> | ReturnType<typeof extraUpdateSomeData>  |  MainUserAtction
