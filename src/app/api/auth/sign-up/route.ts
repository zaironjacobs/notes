import { hash } from 'bcrypt'
import { NextRequest } from 'next/server'
import { createDbUser, getDbUser } from '@/services/db/user'
import { internalServerErrorResponse, okCreatedResponseWithObj } from '@/utils/responses'
import { IUser, IUserCreate } from '@/interfaces/api/user'
import { IDBUserCreate } from '@/interfaces/db/user'

export async function POST(request: NextRequest) {
    const userCreate: IUserCreate = await request.json()
    const saltRounds = 10
    const passwordHashed = await hash(userCreate.password, saltRounds)
    const dbUserCreate: IDBUserCreate = {
        email: userCreate.email,
        first_name: userCreate.firstName,
        last_name: userCreate.lastName,
        password: passwordHashed,
    }

    try {
        const result = await createDbUser({ dbUserCreate })
        if (result.affectedRows !== 1) return internalServerErrorResponse()

        const dbUser = await getDbUser({ id: result.insertId })

        const user: IUser = {
            id: dbUser.id,
            firstName: dbUser.first_name,
            lastName: dbUser.last_name,
            email: dbUser.email,
        }

        console.log(`User ${user.email}::${user.id} created successfully`)

        return okCreatedResponseWithObj(user)
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}
