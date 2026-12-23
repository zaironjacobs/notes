export interface IUser {
    id: number
    firstName: string
    lastName: string
    email: string
}

export interface IUserCreate {
    email: string
    firstName: string
    lastName: string
    password: string
}

export interface IUserLogin {
    email: string
    password: string
}
