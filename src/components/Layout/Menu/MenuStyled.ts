import styled from 'styled-components'
import { theme } from '@/theme'

interface IContentProps {
    menuOpen: boolean
}

interface IOverlayProps {
    menuOpen: boolean
}

export const Content = styled.nav<IContentProps>`
    position: absolute;
    display: flex;
    flex-direction: column;
    height: 100vh;
    max-width: 12.5rem;
    width: 100%;
    background-color: ${theme.colors.blueNormal};
    box-shadow: ${({ menuOpen }) => (menuOpen ? 'rgba(0, 0, 0, 0.15) 0 0.3rem 1rem;' : 'rgba(0, 0, 0, 0) 0 0.3rem 1rem;')};
    transition: transform 0.3s ease-in-out;
    transform: ${({ menuOpen }) => (menuOpen ? 'translateX(0)' : 'translateX(-100%)')};
    z-index: 999999999;

    ${theme.media.md} {
        max-width: 18.75rem;
    }
`

export const InitialsWrapper = styled.div`
    height: 4.6rem;
    margin-left: 1.8rem;
    margin-top: 2rem;
    width: fit-content;
`

export const InitialsText = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 4rem;
    width: 4rem;
    font-size: 1.25rem;
    font-weight: 500;
    color: ${theme.colors.white};
    background-color: ${theme.colors.blueLight};
    border-radius: 50%;
    transition: 0.3s;
    text-decoration: unset;

    ${theme.media.md} {
        font-size: 2rem;
        height: 5.3rem;
        width: 5.3rem;
    }
`

export const MenuUl = styled.ul`
    list-style-type: none;
    margin: 0 0 0 1.8rem;
    padding: 1.8rem 0 0 0;

    ${theme.media.md} {
        padding: 2.8rem 0 0 0;
    }
`

export const MenuLi = styled.li`
    margin-bottom: 1.5rem;
    color: ${theme.colors.white};
    font-size: 1.5rem;
    font-weight: 400;
    width: fit-content;
    cursor: pointer;

    :last-of-type {
        margin-bottom: 0;
    }
`

export const MenuLiDiv = styled.div`
    color: ${theme.colors.white};
    font-size: 1.5rem;
    font-weight: 400;
    text-decoration: none;

    ${theme.media.md} {
        font-size: 1.8rem;
    }
`

export const Overlay = styled.div<IOverlayProps>`
    position: absolute;
    height: 100vh;
    width: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: ${({ menuOpen }) => (menuOpen ? 'block' : 'none')};
    z-index: 99999999;
`
