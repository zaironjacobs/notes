export interface IDBUser {
    id: number
    first_name: string
    last_name: string
    email: string
    password: string
}

export interface IDBUserCreate {
    first_name: string
    last_name: string
    email: string
    password: string
}
