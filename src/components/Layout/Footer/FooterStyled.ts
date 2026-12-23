import styled from 'styled-components'
import { theme } from '@/theme'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'

export const Content = styled.footer`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: ${theme.footer.mobileHeight};
    background-color: ${theme.colors.white};
    border-top: 1px solid ${theme.colors.grayLight};
    padding: 1rem;
`

export const GitHubIconWrapper = styled.div`
    margin-bottom: 0.6rem;
`

export const GitHubIcon = styled(FontAwesomeIcon)`
    color: ${theme.colors.grayDark};
    font-size: 1.5rem;

    :hover {
        color: ${theme.colors.blueLight};
    }
`

export const BuiltByLink = styled(Link)`
    color: ${theme.colors.grayDark};
    cursor: pointer;

    :hover {
        color: ${theme.colors.blueLight};
    }
`
