import axios, { AxiosResponse } from 'axios'
import { IUser } from '@/interfaces/api/user'

const url = '/api/users/me'

/**
 * Get user.
 */
export async function getUser() {
    const { data }: AxiosResponse<IUser> = await axios({
        url,
        method: 'get',
    })

    return data
}

/**
 * Delete user.
 */
export async function deleteUser() {
    await axios({
        url,
        method: 'delete',
    })
}
