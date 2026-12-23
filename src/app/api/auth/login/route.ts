import { compare } from 'bcrypt'
import { getSession } from '@/libs/session'
import { NextRequest } from 'next/server'
import { IUserLogin } from '@/interfaces/api/user'
import { internalServerErrorResponse, loginFailedResponse, okCreatedResponseWithObj } from '@/utils/responses'
import { getDbUserByEmail } from '@/services/db/user'

export async function POST(request: NextRequest) {
    const userLogin: IUserLogin = await request.json()

    try {
        const dbUser = await getDbUserByEmail({ email: userLogin.email })
        if (!dbUser) return loginFailedResponse()

        const match = await compare(userLogin.password, dbUser.password)
        if (!match) return loginFailedResponse()

        const session = await getSession()
        session.user = {
            id: dbUser.id,
            firstName: dbUser.first_name,
            lastName: dbUser.last_name,
            email: dbUser.email,
        }
        await session.save()

        console.log(`User ${session.user.email}::${session.user.id} logged in successfully`)

        return okCreatedResponseWithObj(session.user)
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}
