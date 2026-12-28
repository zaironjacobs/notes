import axios, { AxiosResponse } from 'axios'
import { IUser } from '@/interfaces/api/user'
import { API_V1_PREFIX } from '@/constants'

const url = `${API_V1_PREFIX}/users/me`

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
