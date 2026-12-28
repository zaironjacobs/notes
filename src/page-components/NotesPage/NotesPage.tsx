'use client'

import {
    AllNotesCheckbox,
    DivWrapper,
    InputCheckbox,
    InputFile,
    NoteLink,
    NoteName,
    NoteNew,
    NotesHeaderOne,
    NotesHeaderOneLeft,
    NotesHeaderTwo,
    NoteTrash,
    NoteUpload,
    NoteWrapper,
    SingleNote,
    Title,
} from '@/page-components/NotesPage/NotesPageStyled'
import React, { ChangeEvent, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createNote, deleteNote, getNotes, getNotesCount } from '@/services/api/notes'
import { Pagination } from '@/components/Pagination/Pagination'
import { NewNoteModal } from '@/components/NewNoteModal'
import { INote, INoteCreate } from '@/interfaces/api/note'
import { ConfirmationModal } from '@/components/ConfirmationModal'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFileUpload, faPlusCircle, faTrash } from '@fortawesome/free-solid-svg-icons'
import { useUser } from '@/providers/user'
import { useRouter } from 'next/navigation'
import { Path } from '@/constants/path'
import { MAX_NOTE_CONTENT, MAX_NOTE_NAME_LENGTH, PAGINATION_LIMIT } from '@/constants'

export const NotesPage = () => {
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [notesCheckedId, setNotesCheckedId] = useState<number[]>([])
    const [showNewNoteModal, setShowNewNoteModal] = useState<boolean>(false)
    const [showDeleteNotesConfirmationModal, setShowDeleteNotesConfirmationModal] = useState<boolean>(false)
    const router = useRouter()

    const showTrash = notesCheckedId.length > 0
    const queryClient = useQueryClient()
    const { user } = useUser()

    const notesQuery = useQuery<INote[]>({
        queryKey: ['notes', currentPage, user?.id],
        queryFn: () => {
            return getNotes({ page: currentPage, limit: PAGINATION_LIMIT, includeContent: false })
        },
        refetchOnWindowFocus: false,
        enabled: !!user,
    })

    const noteCreateMutation = useMutation({
        mutationKey: ['note-create', user?.id],
        mutationFn: async (noteCreate: INoteCreate) => await createNote({ noteCreate }),
        onSuccess: async (note) => {
            // Invalidate and refetch
            await queryClient.invalidateQueries({ queryKey: ['notes-count', user?.id] })
            await queryClient.invalidateQueries({ queryKey: ['notes', currentPage, user?.id] })

            router.push(`${Path.NOTES}/${note.id}?edit=true`)
        },
    })

    const noteDeleteMutation = useMutation({
        mutationKey: ['note-delete', user?.id],
        mutationFn: async (id: number) => deleteNote({ id }),
        onSuccess: async () => {
            // Invalidate and refetch
            await queryClient.invalidateQueries({ queryKey: ['notes-count', user?.id] })
            await queryClient.invalidateQueries({ queryKey: ['notes', currentPage, user?.id] })
        },
    })

    const notesCountQuery = useQuery({
        queryKey: ['notes-count', user?.id],
        queryFn: getNotesCount,
        enabled: !!user,
    })

    // Calculate total pages
    const totalPages = calculateTotalPages(notesCountQuery.data?.count ?? 0)

    // Calculate the total pages
    function calculateTotalPages(notesCount: number) {
        return Math.ceil(notesCount / PAGINATION_LIMIT)
    }

    // Delete all selected notes
    function deleteSelectedNotes() {
        for (const id of notesCheckedId) {
            noteDeleteMutation.mutate(id)
        }
        setShowDeleteNotesConfirmationModal(false)

        // Go to previous page if current page becomes empty
        if (notesQuery.data) {
            if (notesCheckedId.length === notesQuery.data.length && currentPage > 1) {
                setCurrentPage((prevCurrentPage) => prevCurrentPage - 1)
            }
        }

        setNotesCheckedId([])
    }

    // Upload note
    function uploadNote(e: ChangeEvent<HTMLInputElement>) {
        const files = e.target.files
        if (!files) return

        const file = files[0]
        const filename: string = file.name
        const fileSize: number = file.size

        if (filename.length > MAX_NOTE_NAME_LENGTH) return
        if (fileSize > MAX_NOTE_CONTENT) return

        const reader = new FileReader()
        reader.readAsText(file)
        reader.onload = async () => {
            const fileContent = reader.result as string
            const noteCreate: INoteCreate = { name: filename, content: fileContent }
            noteCreateMutation.mutate(noteCreate)
            await notesQuery.refetch()
        }
        reader.onerror = () => {}
    }

    // Add or remove the id of the selected notes to selectedNotesId
    function onNoteCheckboxChange(e: ChangeEvent<HTMLInputElement>, note: INote) {
        if (e.target.checked) {
            note.isChecked = true
            notesCheckedId.push(note.id)
            setNotesCheckedId(notesCheckedId.filter((id) => id))
        } else {
            setNotesCheckedId(notesCheckedId.filter((id) => id !== note.id))
            note.isChecked = false
        }
    }

    // Toggle all notes
    function toggleCheckNotes() {
        if (!notesQuery.data) return

        const checkNotes = (notes: INote[], isChecked: boolean) => {
            notes.forEach((note) => (note.isChecked = isChecked))
        }

        if (notesCheckedId.length < 1) {
            checkNotes(notesQuery.data, true)
            setNotesCheckedId(() => {
                const selectedNotesId: number[] = []
                notesQuery.data.forEach((note: INote) => {
                    selectedNotesId.push(note.id)
                })
                return selectedNotesId
            })
        } else {
            checkNotes(notesQuery.data, false)
            setNotesCheckedId([])
        }
    }

    function openNewNoteModal() {
        setShowNewNoteModal(true)
    }

    function closeNewNoteModal() {
        setShowNewNoteModal(false)
    }

    function openDeleteNotesConfirmationModal() {
        setShowDeleteNotesConfirmationModal(true)
    }

    function closeDeleteNotesConfirmationModal() {
        setShowDeleteNotesConfirmationModal(false)
    }

    return (
        <DivWrapper>
            {/* Confirmation Popup */}
            {showDeleteNotesConfirmationModal && (
                <ConfirmationModal
                    text="Delete all selected notes?"
                    action={deleteSelectedNotes}
                    closeModal={closeDeleteNotesConfirmationModal}
                />
            )}

            {/* New notes modal */}
            {showNewNoteModal && <NewNoteModal createNote={noteCreateMutation.mutate} closeModal={closeNewNoteModal} />}

            {/* Header One */}
            <NotesHeaderOne>
                <Title>My notes</Title>
                <NotesHeaderOneLeft>
                    {showTrash && (
                        <NoteTrash onClick={openDeleteNotesConfirmationModal}>
                            <FontAwesomeIcon icon={faTrash} />
                        </NoteTrash>
                    )}
                    <label htmlFor="file-input">
                        <NoteUpload>
                            <FontAwesomeIcon icon={faFileUpload} />
                            <InputFile id="file-input" onChange={uploadNote} />
                        </NoteUpload>
                    </label>
                    <NoteNew onClick={openNewNoteModal}>
                        <FontAwesomeIcon icon={faPlusCircle} />
                    </NoteNew>
                </NotesHeaderOneLeft>
            </NotesHeaderOne>

            {/* Header Two */}
            {notesQuery.data && notesQuery.data.length > 0 && (
                <NotesHeaderTwo>
                    <AllNotesCheckbox
                        checked={notesCheckedId.length === notesQuery.data.length}
                        onChange={toggleCheckNotes}
                    ></AllNotesCheckbox>
                </NotesHeaderTwo>
            )}

            {/* Notes */}
            {notesQuery.data &&
                notesQuery.data.map((note) => (
                    <NoteWrapper key={note.id}>
                        <InputCheckbox checked={note.isChecked} onChange={(e) => onNoteCheckboxChange(e, note)} />
                        <NoteLink href={`${Path.NOTES}/${note.id}`}>
                            <SingleNote>
                                <NoteName>{note.name}</NoteName>
                            </SingleNote>
                        </NoteLink>
                    </NoteWrapper>
                ))}

            {/* Pagination */}
            {notesQuery.data && notesQuery.data.length > 0 && (
                <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages} />
            )}
        </DivWrapper>
    )
}
