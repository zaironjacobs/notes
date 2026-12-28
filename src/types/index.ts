import { NextRequest, NextResponse } from 'next/server'
import { IUser } from '@/interfaces/api/user'

export type NextContext = { params: Promise<Record<string, string>> }

export type AuthenticatedHandler = (
    request: NextRequest,
    context: NextContext & { user: IUser }
) => Promise<NextResponse | Response>
