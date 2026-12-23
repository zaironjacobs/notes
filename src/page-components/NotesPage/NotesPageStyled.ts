import styled from 'styled-components'
import { theme } from '@/theme'
import Link from 'next/link'

export const NoteLink = styled(Link)`
    width: 100%;
`

export const DivWrapper = styled.div`
    padding-top: 2rem;
    max-width: 64rem;
    width: 100%;
`

export const NotesHeaderOne = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0 0.6rem 0 0.6rem;
    margin-bottom: 1.5rem;
    height: 2.5rem;
`

export const InputFile = styled.input.attrs({ type: 'file' })`
    display: none;
`

export const NotesHeaderOneLeft = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 0.5rem;
`

export const NoteNew = styled.div`
    text-align: center;
    font-size: 1.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;
    margin-left: 25px;
    color: ${theme.colors.greenNormal};

    ::after {
        content: 'new';
        display: block;
        font-size: 0.8rem;
    }

    :hover {
        color: ${theme.colors.greenLight};
    }

    ${theme.media.md} {
        font-size: 2rem;
    }
`

export const NoteUpload = styled.div`
    text-align: center;
    font-weight: 600;
    font-size: 1.5rem;
    cursor: pointer;
    transition: 0.3s;
    margin-left: 1.5rem;
    color: ${theme.colors.grayDark};

    ::after {
        content: 'upload';
        display: block;
        font-size: 0.8rem;
    }

    :hover {
        color: ${theme.colors.grayNormal};
    }

    ${theme.media.md} {
        font-size: 2rem;
    }
`

export const NoteTrash = styled.div`
    text-align: center;
    align-self: flex-end;
    font-size: 1.5rem;
    font-weight: 600;
    transition: 0.3s;
    color: ${theme.colors.redNormal};
    cursor: pointer;

    :after {
        content: 'delete';
        display: block;
        font-size: 0.8rem;
    }

    :hover {
        color: ${theme.colors.redLight};
    }

    ${theme.media.md} {
        font-size: 2rem;
    }
`

export const NotesHeaderTwo = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    height: 2.8rem;
    margin-bottom: 0.5rem;
`

export const AllNotesCheckbox = styled.input.attrs({ type: 'checkbox' })`
    cursor: pointer;
    margin-right: 1.5rem;
`

export const NoteWrapper = styled.div`
    display: flex;
    width: 100%;
    border-bottom: 1px solid ${theme.colors.grayDark};
    transition: 0.1s ease-in-out;

    :hover {
        background-color: ${theme.colors.grayLighter};
    }
`

export const SingleNote = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    font-size: 1rem;
    height: 2.8rem;
`

export const InputCheckbox = styled.input.attrs({ type: 'checkbox' })`
    margin-right: 25px;
    cursor: pointer;
`

export const NoteName = styled.span`
    font-weight: 600;
    width: 100%;
    padding: 1.125rem 0.188rem 1.125rem 0.188rem;
    cursor: pointer;
    font-size: 1.2rem;
`

export const Title = styled.h1`
    font-size: 2rem;
    font-weight: 600;

    ${theme.media.md} {
        font-size: 2rem;
    }
`
