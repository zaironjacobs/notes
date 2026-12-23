import axios, { AxiosResponse } from 'axios'
import { IUser } from '@/interfaces/api/user'

const url = '/api/users'

/**
 * Get user.
 */
export async function getUser() {
    const { data }: AxiosResponse<IUser> = await axios({
        url: `${url}/me`,
        method: 'get',
    })

    return data
}
