import { getNotesCountByUserId } from '@/services/db/notes'
import { internalServerErrorResponse, okResponseWithObj } from '@/utils/responses'
import { withAuth } from '@/helpers/server'

export const GET = withAuth(async (_request, { user }) => {
    try {
        const count = await getNotesCountByUserId({ userId: user.id })

        return okResponseWithObj({ count })
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
})
