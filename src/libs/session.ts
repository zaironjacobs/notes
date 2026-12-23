import { getIronSession, SessionOptions } from 'iron-session'
import { cookies } from 'next/headers'
import { IUser } from '@/interfaces/api/user'

export interface SessionData {
    user?: IUser
}

export const sessionOptions: SessionOptions = {
    password: process.env.IRON_SESSION_PASSWORD,
    cookieName: 'app-session',
    cookieOptions: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
    },
}

export async function getSession() {
    return await getIronSession<SessionData>(await cookies(), sessionOptions)
}
