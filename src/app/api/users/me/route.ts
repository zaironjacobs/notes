import { withAuth } from '@/helpers/server'
import { okResponseWithObj } from '@/utils/responses'

export const GET = withAuth(async ({ user }) => {
    return okResponseWithObj(user)
})
