import styled from 'styled-components'
import { theme } from '@/theme'

export const DivWrapper = styled.div`
    display: flex;
    justify-content: center;
    flex-flow: column;
    align-items: center;
    margin-top: 3rem;
    margin-bottom: 1rem;
    width: 100%;
`

export const NotFoundCode = styled.p`
    font-size: 6.25rem;
    line-height: 1;
    text-transform: uppercase;

    ${theme.media.md} {
        font-size: 8.75rem;
    }

    ${theme.media.xl} {
        font-size: 10rem;
    }
`

export const NotFoundText = styled.p`
    font-size: 1.25rem;
    text-transform: uppercase;

    ${theme.media.md} {
        font-size: 1.5rem;
    }

    ${theme.media.xl} {
        font-size: 1.6rem;
    }
`
