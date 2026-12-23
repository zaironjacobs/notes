import styled from 'styled-components'
import { theme } from '@/theme'

export const MainWrapper = styled.main`
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 100%;
    padding: 0 1rem 0 1rem;
    min-height: calc(100vh - ${theme.header.mobileHeight} - ${theme.footer.mobileHeight});
`
