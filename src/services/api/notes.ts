import axios, { AxiosResponse } from 'axios'
import { INote, INoteCount, INoteCreate, INoteUpdate } from '@/interfaces/api/note'
import { API_V1_PREFIX } from '@/constants'

const url = `${API_V1_PREFIX}/notes`

/**
 * Get a note.
 */
export async function getNote({ id }: { id: number }) {
    const { data }: AxiosResponse<INote> = await axios({
        url: `${url}/${id}`,
        method: 'get',
    })

    return data
}

/**
 * Get notes.
 */
export async function getNotes({
    page,
    limit,
    includeContent,
}: {
    page: number
    limit: number
    includeContent: boolean
}) {
    const { data }: AxiosResponse<INote[]> = await axios({
        url: `${url}?page=${page}&limit=${limit}&include-content=${includeContent}`,
        method: 'get',
    })

    return data
}

/**
 * Get notes count.
 */
export async function getNotesCount() {
    const { data }: AxiosResponse<INoteCount> = await axios({
        url: `${url}/count`,
        method: 'get',
    })

    return data
}

/**
 * Create note.
 */
export async function createNote({ noteCreate }: { noteCreate: INoteCreate }) {
    const { data }: AxiosResponse<INote> = await axios({
        url: url,
        data: noteCreate,
        method: 'post',
    })

    return data
}

/**
 * Update note.
 */
export async function updateNote({ noteUpdate }: { noteUpdate: INoteUpdate }) {
    await axios({
        url: `${url}/${noteUpdate.id}`,
        data: noteUpdate,
        method: 'put',
    })
}

/**
 * Delete note.
 */
export async function deleteNote({ id }: { id: number }) {
    await axios({
        url: `${url}/${id}`,
        method: 'delete',
    })
}
