export interface User {
    login: string,
    email: string,
    password: string,
    phone?: string,
    age?: number,
    hobby?: string,
    about?: string
}


export type NewCreationUser = Pick<User, 'login' | 'email' | 'password'>

