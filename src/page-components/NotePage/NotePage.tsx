'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { INote, INoteUpdate } from '@/interfaces/api/note'
import {
    Back,
    DivWrapper,
    Form,
    Loading,
    NoteEdit,
    NoteFull,
    NoteHeader,
    NoteInput,
    NoteNameWrapper,
    NoteOptionsWrapper,
    NoteSave,
    NoteTextArea,
    NoteTrash,
} from '@/page-components/NotePage/NotePageStyled'
import { ConfirmationModal } from '@/components/ConfirmationModal/ConfirmationModal'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faCircleLeft, faEdit, faTrash } from '@fortawesome/free-solid-svg-icons'
import { useMutation, useQuery } from '@tanstack/react-query'
import { deleteNote, getNote, updateNote } from '@/services/api/notes'
import * as yup from 'yup'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useUser } from '@/providers/user'
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Path } from '@/constants/path'
import { MAX_NOTE_CONTENT, MAX_NOTE_NAME_LENGTH } from '@/constants'
import { removeQueryParamFromUrl } from '@/helpers/client'

const schema = yup.object({
    name: yup.string().max(MAX_NOTE_NAME_LENGTH).required('Required'),
    content: yup.string().max(MAX_NOTE_CONTENT),
})

export const NotePage = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const { id } = useParams<{ id: string }>()
    const noteId = Number(id)
    const [showDeleteNoteConfirmationModal, setShowDeleteNoteConfirmationModal] = useState<boolean>(false)
    const [editMode, setEditMode] = useState<boolean>(searchParams.get('edit')?.toLowerCase() === 'true' || false)
    const { user } = useUser()
    const form = useForm({ resolver: yupResolver(schema) })
    const pathname = usePathname()

    const noteQuery = useQuery<INote>({
        queryKey: ['note', noteId, user?.id],
        queryFn: () => getNote({ id: noteId }),
        refetchOnWindowFocus: false,
        enabled: !!user,
        retry: false,
    })

    useEffect(() => {
        if (noteQuery.data) {
            form.reset({ name: noteQuery.data.name, content: noteQuery.data.content })
        }
    }, [noteQuery.data, form])

    const noteUpdateMutation = useMutation({
        mutationKey: ['note-update-mutation', user?.id],
        mutationFn: async (noteUpdate: INoteUpdate) => {
            return await updateNote({ noteUpdate })
        },
    })

    const noteDeleteMutation = useMutation({
        mutationKey: ['note-delete-mutation', user?.id],
        mutationFn: async (id: number) => await deleteNote({ id }),
        onSuccess: async () => {
            router.push(Path.NOTES)
        },
    })

    const contentWatch = useWatch({ control: form.control, name: 'content' })
    const noteIsFull = useMemo(() => {
        if (!contentWatch) return false
        return contentWatch.length >= MAX_NOTE_CONTENT
    }, [contentWatch])

    function saveNote() {
        if (editMode) {
            const noteUpdate: INoteUpdate = {
                id: Number(noteId),
                name: form.getValues('name'),
                content: form.getValues('content') || '',
            }
            noteUpdateMutation.mutate(noteUpdate)
            const newUrl = removeQueryParamFromUrl({ queryParam: 'edit', searchParams, pathname })
            router.replace(newUrl, { scroll: false })
        }
    }

    function deleteCurrentNote() {
        noteDeleteMutation.mutate(Number(noteId))
    }

    function goToPreviousPage() {
        router.push(Path.NOTES)
    }

    function onSaveClick() {
        if (!noteIsFull) {
            saveNote()
            setEditMode(false)
        }
    }

    function onTrashClick() {
        openDeleteNoteConfirmationModal()
    }

    function onEditClick() {
        setEditMode(true)
    }

    function openDeleteNoteConfirmationModal() {
        setShowDeleteNoteConfirmationModal(true)
    }

    function closeDeleteNoteConfirmationModal() {
        setShowDeleteNoteConfirmationModal(false)
    }

    return (
        <DivWrapper>
            {noteQuery.data && (
                <>
                    {/* Confirmation modal */}
                    {showDeleteNoteConfirmationModal && (
                        <ConfirmationModal
                            text="Are you sure you want to delete this note?"
                            action={deleteCurrentNote}
                            closeModal={closeDeleteNoteConfirmationModal}
                        />
                    )}

                    {/* Header One */}
                    <NoteHeader>
                        <Back icon={faCircleLeft} onClick={goToPreviousPage} />
                        <NoteOptionsWrapper>
                            {!editMode && (
                                <NoteEdit onClick={onEditClick}>
                                    <FontAwesomeIcon icon={faEdit} />
                                </NoteEdit>
                            )}
                            {editMode && (
                                <NoteSave editMode={editMode} onClick={onSaveClick}>
                                    <FontAwesomeIcon icon={faCheck} />
                                </NoteSave>
                            )}

                            <NoteTrash onClick={onTrashClick}>
                                <FontAwesomeIcon icon={faTrash} />
                            </NoteTrash>
                        </NoteOptionsWrapper>
                    </NoteHeader>

                    {/* Form */}
                    <Form>
                        <NoteNameWrapper>
                            <NoteInput
                                placeholder="Name..."
                                type="text"
                                autoComplete="off"
                                disabled={!editMode}
                                maxLength={MAX_NOTE_NAME_LENGTH}
                                {...form.register('name')}
                            />
                        </NoteNameWrapper>
                        <NoteTextArea
                            placeholder="Your ideas..."
                            disabled={!editMode}
                            maxLength={MAX_NOTE_CONTENT}
                            autoFocus
                            {...form.register('content')}
                        />
                    </Form>
                    {noteIsFull && <NoteFull>Note full</NoteFull>}
                </>
            )}
            {noteQuery.isLoading && <Loading>Loading....</Loading>}
            {noteQuery.error && <Loading>Could not find note</Loading>}
        </DivWrapper>
    )
}
