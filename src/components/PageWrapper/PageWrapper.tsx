'use client'

import { ReactNode, Suspense, useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useUser } from '@/providers/user'
import { Path } from '@/constants/path'
import { GlobalStyle } from '@/components/GlobalStyle'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Menu } from '@/components/Layout/Menu'
import { Header } from '@/components/Layout/Header'
import { MainWrapper } from '@/components/PageWrapper/PageWrapperStyled'
import { Footer } from '@/components/Layout/Footer'
import { PageLoading } from '@/components/PageLoading'

const queryClient = new QueryClient({
    defaultOptions: { queries: { refetchOnWindowFocus: false } },
})

const publicPaths = [Path.LOGIN.toString(), Path.SIGN_UP.toString()]
const hiddenFromLoggedInUserPaths = [Path.LOGIN.toString(), Path.SIGN_UP.toString()]

export const PageWrapper = ({ children }: { children: ReactNode }) => {
    const router = useRouter()
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState<boolean>(false)
    const { user } = useUser()

    const guard = useMemo<{ canShowPage: boolean; goToInstead?: string }>(() => {
        if (user) {
            // If user is logged-in and the path requested is not allowed to be shown for a logged-in user:
            // Send user to /notes
            if (hiddenFromLoggedInUserPaths.includes(pathname)) {
                return { canShowPage: false, goToInstead: Path.NOTES }
            }

            // If user is logged-in and the path requested can be shown:
            // Proceed
            else {
                return { canShowPage: true }
            }
        } else {
            // If user is not logged-in and the path requested is a public path:
            // Proceed
            if (publicPaths.includes(pathname)) {
                return { canShowPage: true }
            }

            // If user is not logged-in and the path requested is not a public path:
            // Send user to /login
            else {
                return { canShowPage: false, goToInstead: Path.LOGIN }
            }
        }
    }, [pathname, user])

    useEffect(() => {
        if (!guard.canShowPage && guard.goToInstead) {
            router.push(guard.goToInstead)
        }
    }, [guard, router])

    if (guard.canShowPage) {
        return (
            <>
                <GlobalStyle />
                <QueryClientProvider client={queryClient}>
                    <Suspense fallback={<PageLoading />}>
                        <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
                        <Header setMenuOpen={setMenuOpen} />
                        <MainWrapper>{children}</MainWrapper>
                        <Footer />
                    </Suspense>
                </QueryClientProvider>
            </>
        )
    } else {
        return (
            <>
                <GlobalStyle />
                <PageLoading />
            </>
        )
    }
}
