import { INote, INoteUpdate } from '@/interfaces/api/note'
import { deleteDbNote, getDbNote, updateDbNote } from '@/services/db/notes'
import { withAuth } from '@/helpers/server'
import { internalServerErrorResponse, noteNotFoundResponse, okResponse, okResponseWithObj } from '@/utils/responses'

export const GET = withAuth(async (_request, { params, user }) => {
    const noteId = Number((await params).id)

    try {
        const dbNote = await getDbNote({ userId: user.id, noteId, includeContent: true })
        if (!dbNote) return noteNotFoundResponse()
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
})

export const PUT = withAuth(async (request, { params, user }) => {
    const noteId = Number((await params).id)

    try {
        const noteUpdate: INoteUpdate = await request.json()
        const affectedRows = await updateDbNote({ userId: user.id, noteId, dbNoteUpdate: noteUpdate })
        if (affectedRows !== 1) return internalServerErrorResponse()

        const dbNote = await getDbNote({ userId: user.id, noteId, includeContent: true })
        if (!dbNote) return noteNotFoundResponse()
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
})

export const DELETE = withAuth(async (_request, { params, user }) => {
    const noteId = Number((await params).id)

    try {
        const dbNote = await getDbNote({ userId: user.id, noteId, includeContent: false })
        if (!dbNote) return noteNotFoundResponse()

        const affectedRows = await deleteDbNote({ userId: user.id, noteId })
        if (affectedRows !== 1) return internalServerErrorResponse()

        console.log(`Note id::${noteId} deleted successfully`)

        return okResponse()
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
})
