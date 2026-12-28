import axios, { AxiosResponse } from 'axios'
import { IUser, IUserCreate } from '@/interfaces/api/user'
import { API_V1_PREFIX } from '@/constants'

const url = `${API_V1_PREFIX}/auth`

/**
 * Sign-Up.
 */
export async function signUp({ userCreate }: { userCreate: IUserCreate }) {
    await axios({
        url: `${url}/sign-up`,
        method: 'post',
        data: userCreate,
    })
}

/**
 * Login
 */
export async function login({ email, password }: { email: string; password: string }) {
    const { data }: AxiosResponse<IUser> = await axios({
        url: `${url}/login`,
        method: 'post',
        data: { email, password },
    })

    return data
}

/**
 * Logout
 */
export async function logout() {
    await axios({
        url: `${url}/logout`,
        method: 'post',
    })
}
