import { getUserFromSession } from '@/utils'
import { okResponseWithObj, userNotAuthenticatedResponse } from '@/utils/responses'

export async function GET() {
    const user = await getUserFromSession()
    if (!user) return userNotAuthenticatedResponse()

    return okResponseWithObj(user)
}
