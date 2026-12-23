import styled from 'styled-components'
import { theme } from '@/theme'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

interface INoteEditMode {
    editMode: boolean
}

export const DivWrapper = styled.div`
    max-width: 64rem;
    width: 100%;
`

export const NoteHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 0 0.6rem 0 0.6rem;
    margin-top: 1rem;
    margin-bottom: 1rem;
`

export const NoteEdit = styled.div`
    text-align: center;
    font-size: 1.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;
    margin-left: 1.5rem;
    color: ${theme.colors.yellowNormal};

    :hover {
        color: ${theme.colors.yellowLight};
    }

    :after {
        content: 'edit';
        display: block;
        font-size: 0.8rem;
    }

    ${theme.media.md} {
        font-size: 2rem;
    }
`

export const NoteOptionsWrapper = styled.div`
    display: flex;
    justify-content: end;
    position: relative;
`

export const NoteTrash = styled.div`
    text-align: center;
    font-weight: 600;
    font-size: 1.5rem;
    right: 0.6rem;
    margin-left: 1.5rem;
    transition: 0.3s;
    color: ${() => theme.colors.redNormal};
    cursor: pointer;

    :after {
        content: 'delete';
        display: block;
        font-size: 0.8rem;
    }

    :hover {
        color: ${() => theme.colors.redLight};
    }

    ${theme.media.md} {
        font-size: 2rem;
    }
`

export const NoteSave = styled.div<INoteEditMode>`
    text-align: center;
    font-size: 1.5rem;
    font-weight: 600;
    right: 0;
    color: ${(props) => (props.editMode ? theme.colors.greenNormal : theme.colors.grayLight)};
    cursor: ${(props) => (props.editMode ? 'pointer' : 'not-allowed')};
    transition: 0.3s;
    margin-left: 1.5rem;

    :after {
        content: 'save';
        display: block;
        font-size: 0.8rem;
    }

    :hover {
        color: ${(props) => (props.editMode ? theme.colors.greenLight : null)};
    }

    ${theme.media.md} {
        font-size: 2rem;
    }
`

export const NoteNameWrapper = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
`

export const NoteInput = styled.input`
    font-size: 1rem;
    font-weight: 600;
    height: 2.8rem;
    width: 100%;
    padding: 0.6rem;
    color: ${theme.colors.black};
    border: 1px solid ${theme.colors.grayLight};
    border-radius: ${theme.borderRadius};
    cursor: text;
    box-shadow: rgba(0, 0, 0, 0.06) 0 2px 4px 0 inset;

    :disabled {
        color: ${theme.colors.black};
        background-color: ${theme.colors.grayLighter};
        box-shadow: none;
    }
`

export const NoteTextArea = styled.textarea`
    width: 100%;
    height: calc(100vh - ${theme.header.mobileHeight} - 280px);
    margin-top: 0.6rem;
    resize: none;
    padding: 0.6rem;
    font-weight: 400;
    font-size: 1rem;
    border: 1px solid ${theme.colors.grayLight};
    border-radius: ${theme.borderRadius};
    color: ${theme.colors.black};
    cursor: text;
    box-shadow: rgba(0, 0, 0, 0.06) 0 2px 4px 0 inset;

    :disabled {
        color: ${theme.colors.black};
        background-color: ${theme.colors.grayLighter};
        box-shadow: none;
    }
`

export const Loading = styled.div`
    font-size: 1rem;
    display: flex;
    width: 100%;
    justify-content: center;
    margin-top: 1rem;
`

export const Form = styled.form`
    width: 100%;
`

export const Back = styled(FontAwesomeIcon)`
    font-size: 2.25rem;
    color: ${theme.colors.blueNormal};
    cursor: pointer;
    transition: 0.3s;

    :hover {
        color: ${theme.colors.blueLight};
    }

    ${theme.media.md} {
        font-size: 2.5rem;
    }
`

export const NoteFull = styled.div`
    margin-top: 0.5rem;
    color: ${theme.colors.redLight};
`
