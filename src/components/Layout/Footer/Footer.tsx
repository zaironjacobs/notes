import Link from 'next/link'
import { BuiltByLink, Content, GitHubIcon, GitHubIconWrapper } from '@/components/Layout/Footer/FooterStyled'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import React from 'react'

export const Footer = () => {
    return (
        <Content>
            <GitHubIconWrapper>
                <Link href={'https://github.com/zaironjacobs'} target="_blank">
                    <span>
                        <GitHubIcon icon={faGithub} />
                    </span>
                </Link>
            </GitHubIconWrapper>
            <BuiltByLink href={'https://zaironjacobs.com'} target="_blank">
                Built by Zairon Jacobs
            </BuiltByLink>
        </Content>
    )
}
