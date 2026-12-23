import styled from 'styled-components'
import { theme } from '@/theme'

interface IBoxFirstProps {
    backIsEnabled: boolean
}

interface IBoxLastProps {
    nextIsEnabled: boolean
}

interface IBoxInnerProps {
    active: boolean
    isNaN: boolean
}

export const DivWrapper = styled.nav`
    display: flex;
    justify-content: center;
    margin: 2rem 0 2rem 0;

    * {
        margin: 0 0.3rem 0 0.3rem;
    }
`

export const Box = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 2rem;
    height: 2rem;
    background-color: ${theme.colors.grayLighter};
    font-size: 1rem;
    border-radius: 0.3rem;

    ${theme.media.sm} {
        width: 2.8rem;
        height: 2.8rem;
    }
`

export const BoxPrevious = styled(Box)<IBoxFirstProps>`
    margin: 0 0.3rem 0 0;
    cursor: ${(props) => (props.backIsEnabled ? 'pointer' : undefined)};
    color: ${(props) => (props.backIsEnabled ? undefined : theme.colors.grayLight)};

    :hover {
        background-color: ${(props) => (props.backIsEnabled ? theme.colors.blueLighter : theme.colors.grayLighter)};
    }
`

export const BoxNext = styled(Box)<IBoxLastProps>`
    margin: 0 0 0 0.3rem;
    cursor: ${(props) => (props.nextIsEnabled ? 'pointer' : undefined)};
    color: ${(props) => (props.nextIsEnabled ? undefined : theme.colors.grayLight)};

    :hover {
        background-color: ${(props) => (props.nextIsEnabled ? theme.colors.blueLighter : theme.colors.grayLighter)};
    }
`

export const BoxInner = styled(Box)<IBoxInnerProps>`
    color: ${(props) => (props.active ? theme.colors.white : undefined)};
    background-color: ${(props) => (props.active ? theme.colors.blueLight : undefined)};
    cursor: ${(props) => (props.isNaN ? 'default' : 'pointer')};

    :hover {
        background-color: ${(props) => (props.isNaN ? undefined : theme.colors.blueLighter)};
    }
`
