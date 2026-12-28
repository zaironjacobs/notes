import { withAuth } from '@/helpers/server'
import { internalServerErrorResponse, okResponse, okResponseWithObj } from '@/utils/responses'
import { deleteDbUser } from '@/services/db/users'

export const GET = withAuth(async (_request, { user }) => {
    return okResponseWithObj(user)
})

export const DELETE = withAuth(async (_request, { user }) => {
    try {
        const affectedRows = await deleteDbUser({ userId: user.id })
        if (affectedRows !== 1) return internalServerErrorResponse()

        console.log(`User id::${user.id} deleted successfully`)

        return okResponse()
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
})
