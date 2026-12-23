export interface INote {
    id: number
    name: string
    content: string | undefined
    isChecked: boolean
}

export interface INoteCreate {
    name: string
    content: string
}

export interface INoteUpdate {
    id: number
    name: string
    content: string
}

export interface INoteCount {
    count: number
}
