import { getSession } from '@/libs/session'
import { internalServerErrorResponse, okResponse } from '@/utils/responses'

export async function POST() {
    try {
        const session = await getSession()
        session.destroy()

        return okResponse()
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}
