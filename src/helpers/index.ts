import { getSession } from '@/libs/session'
import { NextRequest } from 'next/server'
import { userNotAuthenticatedResponse } from '@/utils/responses'
import { TNextContext, TNextHandlerWithAuth } from '@/types'

/**
 * With auth.
 */
export function withAuth(handler: TNextHandlerWithAuth) {
    return async (request: NextRequest, context: TNextContext) => {
        const user = (await getSession()).user
        if (user) {
            return handler({ request, user, context })
        } else {
            return userNotAuthenticatedResponse()
        }
    }
}
