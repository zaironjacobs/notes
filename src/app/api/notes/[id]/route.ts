import { INote, INoteUpdate } from '@/interfaces/api/note'
import { NextRequest } from 'next/server'
import { deleteDbNote, getDbNote, updateDbNote } from '@/services/db/note'
import { getUserFromSession } from '@/utils'
import {
    internalServerErrorResponse,
    okResponse,
    okResponseWithObj,
    userNotAuthenticatedResponse,
} from '@/utils/responses'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const user = await getUserFromSession()
    if (!user) return userNotAuthenticatedResponse()

    const noteId = Number((await params).id)

    try {
        const dbNote = await getDbNote({ userId: user.id, noteId, includeContent: true })

        const note: INote = {
            id: dbNote.id,
            name: dbNote.name,
            content: dbNote.content,
            isChecked: false,
        }

        return okResponseWithObj(note)
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const user = await getUserFromSession()
    if (!user) return userNotAuthenticatedResponse()

    const noteId = Number((await params).id)

    try {
        const noteUpdate: INoteUpdate = await request.json()
        const affectedRows = await updateDbNote({ userId: user.id, noteId, dbNoteUpdate: noteUpdate })
        if (affectedRows !== 1) return internalServerErrorResponse()

        const dbNote = await getDbNote({ userId: user.id, noteId, includeContent: true })

        const note: INote = {
            id: dbNote.id,
            name: dbNote.name,
            content: dbNote.content,
            isChecked: false,
        }

        console.log(`Note id::${note.id} updated successfully`)

        return okResponseWithObj(note)
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const user = await getUserFromSession()
    if (!user) return userNotAuthenticatedResponse()

    const noteId = Number((await params).id)

    try {
        const affectedRows = await deleteDbNote({ userId: user.id, noteId })
        if (affectedRows !== 1) return internalServerErrorResponse()

        console.log(`Note id::${noteId} deleted successfully`)

        return okResponse()
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
}
