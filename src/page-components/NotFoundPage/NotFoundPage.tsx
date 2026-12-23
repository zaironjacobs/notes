'use client'

import { DivWrapper, NotFoundCode, NotFoundText } from '@/page-components/NotFoundPage/NotFoundPageStyled'
import { GlobalStyle } from '@/components/GlobalStyle'

export const NotFoundPage = () => {
    return (
        <>
            <GlobalStyle />
            <DivWrapper>
                <NotFoundCode>404</NotFoundCode>
                <NotFoundText>Page Not Found</NotFoundText>
            </DivWrapper>
        </>
    )
}
