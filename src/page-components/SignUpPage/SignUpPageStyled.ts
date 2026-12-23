import styled from 'styled-components'
import { theme } from '@/theme'
import Link from 'next/link'

export const AlreadyHaveAnAccountWrapper = styled.div`
    margin: 1.25rem 0 1.25rem 0;
`

export const Title = styled.h1`
    font-size: 2rem;
    text-align: center;
    margin: 1rem 0 1rem 0;
`
export const Form = styled.form`
    max-width: 23rem;
    display: flex;
    width: 100%;
    flex-direction: column;
`

export const Input = styled.input`
    width: 100%;
    height: 2.8rem;
    padding: 0.5rem;
    border-radius: ${theme.borderRadius};
    border: 1px solid ${theme.colors.grayDark};
    margin-top: 1.25rem;

    :first-of-type {
        margin-top: 0;
    }
`

export const InputWrapper = styled.div`
    margin-bottom: 1rem;
`

export const InputError = styled.p`
    color: ${theme.colors.redLight};
    font-size: 0.8rem;
    margin-top: 0.3rem;

    :before {
        content: '\\00a0';
    }
`

export const Error = styled.p`
    margin-top: 0.5rem;
    text-align: center;
    color: ${theme.colors.redLight};
`

export const AlreadyHaveAccountLink = styled(Link)`
    :hover {
        color: ${theme.colors.blueLight};
    }
`
