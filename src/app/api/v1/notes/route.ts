import { INote, INoteCreate } from '@/interfaces/api/note'
import { internalServerErrorResponse, okCreatedResponseWithObj, okResponseWithObj } from '@/utils/responses'
import { withAuth } from '@/helpers/server'
import { createDbNote, getDbNote, getDbNotes } from '@/services/db/notes'
import { IDBNoteCreate } from '@/interfaces/db/note'

export const POST = withAuth(async (request, { user }) => {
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

        console.log(`Note id::${note.id} created successfully`)

        return okCreatedResponseWithObj(note)
    } catch (error) {
        console.error(error)
        return internalServerErrorResponse()
    }
})

export const GET = withAuth(async (request, { user }) => {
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
})
