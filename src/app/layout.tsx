import { Audiowide, Open_Sans } from 'next/font/google'
import { ReactNode } from 'react'
import { Metadata } from 'next'
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { StyledComponentsRegistry } from '@/components/StyledComponentsRegistry'
import { APP_TITLE } from '@/constants'

config.autoAddCss = false

export function generateMetadata(): Metadata {
    return {
        title: APP_TITLE,
        description: '',
    }
}

const openSans = Open_Sans({
    variable: '--font-open-sans',
    subsets: ['latin'],
})

const audioWide = Audiowide({
    variable: '--font-audio-wide',
    subsets: ['latin'],
    weight: '400',
})

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang="en" className={`${openSans.variable} ${audioWide.variable}`}>
            <body>
                <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
            </body>
        </html>
    )
}
