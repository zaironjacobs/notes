import { getSession } from '@/libs/session'
import { IUser } from '@/interfaces/api/user'

/**
 * Check if a string is a number.
 */
export function isNumber(value: string): boolean {
    if (value.trim() === '') return false
    return !Number.isNaN(Number(value))
}

/**
 * Get user from session.
 */
export async function getUserFromSession() {
    const session = await getSession()
    const user: IUser | undefined = session.user

    return user
}
