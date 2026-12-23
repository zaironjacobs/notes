import { getNotesCountByUserId } from '@/services/db/note'
import { internalServerErrorResponse, okResponseWithObj, userNotAuthenticatedResponse } from '@/utils/responses'
import { getUserFromSession } from '@/utils'

export async function GET() {
    const user = await getUserFromSession()
    if (!user) return userNotAuthenticatedResponse()

    try {
        const count = await getNotesCountByUserId({ userId: user.id })

        return okResponseWithObj({ count })
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}
