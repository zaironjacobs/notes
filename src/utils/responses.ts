import { NextResponse } from 'next/server'

export function loginFailedResponse() {
    return NextResponse.json({ detail: 'Login failed' }, { status: 401 })
}

export function userNotAuthenticatedResponse() {
    return NextResponse.json({ detail: 'User is not authenticated' }, { status: 401 })
}

export function internalServerErrorResponse() {
    return NextResponse.json({ detail: 'Internal server error' }, { status: 500 })
}

export function okResponse() {
    return NextResponse.json({ detail: 'Ok' }, { status: 200 })
}

export function okResponseWithObj(obj: object) {
    return NextResponse.json(obj, { status: 200 })
}

export function okCreatedResponseWithObj(obj: object) {
    return NextResponse.json(obj, { status: 201 })
}

export function noteNotFoundResponse() {
    return NextResponse.json({ detail: 'Note not found' }, { status: 404 })
}
