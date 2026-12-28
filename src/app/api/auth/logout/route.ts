import { getSession } from '@/libs/session'
import { internalServerErrorResponse, okResponse } from '@/utils/responses'
import { withAuth } from '@/helpers/server'

export const POST = withAuth(async () => {
    try {
        const session = await getSession()
        session.destroy()

        return okResponse()
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
})
