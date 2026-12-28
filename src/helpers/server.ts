import { getSession } from '@/libs/session'
import { NextRequest } from 'next/server'
import { userNotAuthenticatedResponse } from '@/utils/responses'
import { AuthenticatedHandler, NextContext } from '@/types'

export function withAuth(handler: AuthenticatedHandler) {
    return async (request: NextRequest, context: NextContext) => {
        const user = (await getSession()).user
        if (!user) {
            return userNotAuthenticatedResponse()
        }

        return handler(request, {
            ...context,
            user,
        })
    }
}
