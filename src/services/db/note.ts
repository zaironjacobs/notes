import { executeQuery } from '@/libs/db'
import { IDBNote, IDBNoteCreate, IDBNoteUpdate } from '@/interfaces/db/note'

export async function createDbNote({ userId, dbNoteCreate }: { userId: number; dbNoteCreate: IDBNoteCreate }) {
    return await executeQuery<{ affectedRows: number; insertId: number }>({
        sql: `
        INSERT INTO notes (user_id, name, content)
        VALUES (?, ?, ?);
        `,
        params: [userId, dbNoteCreate.name, dbNoteCreate.content || ''],
    })
}

export async function getDbNote({
    userId,
    noteId,
    includeContent,
}: {
    userId: number
    noteId: number
    includeContent: boolean
}) {
    let contentField: string | null = null
    if (includeContent) contentField = 'content'
    const rows = await executeQuery<IDBNote[]>({
        sql: `
            SELECT id, name, ${contentField}
            FROM notes
            WHERE id = ? AND user_id = ?;
        `,
        params: [noteId, userId],
    })
    return rows[0]
}

export async function getDbNotes({
    userId,
    includeContent,
    start,
    limit,
}: {
    userId: number
    includeContent: boolean
    start: number
    limit: number
}) {
    let contentField: string | null = null
    if (includeContent) contentField = 'content'
    return await executeQuery<IDBNote[]>({
        sql: `
            SELECT id, name, ${contentField}
            FROM notes
            WHERE user_id = ?
            ORDER BY created_at ASC
            LIMIT ?, ?;
        `,
        params: [userId, start, limit],
    })
}

export async function updateDbNote({
    userId,
    noteId,
    dbNoteUpdate,
}: {
    userId: number
    noteId: number
    dbNoteUpdate: IDBNoteUpdate
}) {
    const rows = await executeQuery<{ affectedRows: number }>({
        sql: `
            UPDATE notes
            SET name = ?, content = ?
            WHERE id = ? AND user_id = ?;
        `,
        params: [dbNoteUpdate.name, dbNoteUpdate.content, noteId, userId],
    })

    return rows.affectedRows
}

export async function deleteDbNote({ userId, noteId }: { userId: number; noteId: number }) {
    const rows = await executeQuery<{ affectedRows: number }>({
        sql: `
            DELETE
            FROM notes
            WHERE id = ? AND user_id = ?;
        `,
        params: [noteId, userId],
    })

    return rows.affectedRows
}

export async function getNotesCountByUserId({ userId }: { userId: number }) {
    const rows = await executeQuery<{ 'COUNT(id)': number }[]>({
        sql: `
            SELECT COUNT(id)
            FROM notes
            WHERE user_id = ?;
        `,
        params: [userId],
    })

    return rows[0]['COUNT(id)']
}
