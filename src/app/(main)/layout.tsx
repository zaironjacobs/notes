import { ReactNode } from 'react'
import { PageWrapper } from '@/components/PageWrapper'
import { getSession } from '@/libs/session'
import { UserProvider } from '@/providers/user'

export default async function Layout({ children }: Readonly<{ children: ReactNode }>) {
    const session = await getSession()
    const user = session.user

    return (
        <UserProvider user={user}>
            <PageWrapper>{children}</PageWrapper>
        </UserProvider>
    )
}
