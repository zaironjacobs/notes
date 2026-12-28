import { withAuth } from '@/helpers/server'
import { okResponseWithObj } from '@/utils/responses'

export const GET = withAuth(async (_request, { user }) => {
    return okResponseWithObj(user)
})
