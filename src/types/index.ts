import { NextRequest, NextResponse } from 'next/server'
import { IUser } from '@/interfaces/api/user'

export type TNextContext = { params: Promise<{ id: string }> }

export type TNextHandlerWithAuth = (params: {
    request: NextRequest
    user: IUser
    context: TNextContext
}) => Promise<NextResponse>
