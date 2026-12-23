import { INote, INoteCreate } from '@/interfaces/api/note'
import { NextRequest } from 'next/server'
import {
    internalServerErrorResponse,
    okCreatedResponseWithObj,
    okResponseWithObj,
    userNotAuthenticatedResponse,
} from '@/utils/responses'
import { getUserFromSession } from '@/utils'
import { createDbNote, getDbNote, getDbNotes } from '@/services/db/note'
import { IDBNoteCreate } from '@/interfaces/db/note'

export async function POST(request: Request) {
    const user = await getUserFromSession()
    if (!user) return userNotAuthenticatedResponse()

    const noteCreate: INoteCreate = await request.json()
    const dbNoteCreate: IDBNoteCreate = {
        name: noteCreate.name,
        content: noteCreate.content,
    }

    try {
        const result = await createDbNote({ userId: user.id, dbNoteCreate })
        if (result.affectedRows !== 1) return internalServerErrorResponse()

        const dbNote = await getDbNote({ userId: user.id, noteId: result.insertId, includeContent: false })
        const note: INote = {
            id: dbNote.id,
            name: dbNote.name,
            content: dbNote.content,
            isChecked: false,
        }

        console.log(`Note ${note.id} created successfully`)

        return okCreatedResponseWithObj(note)
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}

export async function GET(request: NextRequest) {
    const user = await getUserFromSession()
    if (!user) return userNotAuthenticatedResponse()

    const searchParams = request.nextUrl.searchParams
    const page = parseInt(String(searchParams.get('page'))) || 0
    const limit = parseInt(String(searchParams.get('limit'))) || 0
    const includeContent = searchParams.get('include-content') == 'true'
    const start = page * limit - limit

    try {
        const dbNotes = await getDbNotes({ userId: user.id, includeContent, start, limit })

        const notes: INote[] = []
        dbNotes.forEach((note) => {
            notes.push({
                id: note.id,
                name: note.name,
                content: note.content,
                isChecked: false,
            })
        })

        return okResponseWithObj(notes)
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}
