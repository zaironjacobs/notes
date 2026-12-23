import styled from 'styled-components'
import { theme } from '@/theme'

export const Content = styled.header`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: ${theme.header.mobileHeight};
    background-color: ${theme.colors.blueNormal};
    padding: 0 1rem 0 1rem;
`

export const Logo = styled.span`
    color: ${theme.colors.white};
    font-family: 'Audiowide', serif;
    font-size: 1.5rem;
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 3px;
    cursor: pointer;

    :hover {
        text-decoration: unset;
    }

    ${theme.media.md} {
        font-size: 2rem;
    }
`
