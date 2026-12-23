export interface IDBNote {
    id: number
    name: string
    content: string | undefined
}

export interface IDBNoteCreate {
    name: string
    content: string | undefined
}

export interface IDBNoteUpdate {
    name: string
    content: string
}
