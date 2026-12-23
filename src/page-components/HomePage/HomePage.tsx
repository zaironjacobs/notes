'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@/providers/user'
import { Path } from '@/constants/path'

export const HomePage = () => {
    const router = useRouter()
    const { user } = useUser()

    useEffect(() => {
        if (user) {
            router.push(Path.NOTES)
        } else {
            router.push(Path.LOGIN)
        }
    })

    return null
}
