import { withAuth } from '@/helpers'
import { okResponseWithObj } from '@/utils/responses'

export const GET = withAuth(async ({ user }) => {
    return okResponseWithObj(user)
})
