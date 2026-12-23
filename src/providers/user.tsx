'use client'

import React, { createContext, Dispatch, ReactNode, useContext, useState } from 'react'
import { IUser } from '@/interfaces/api/user'

/**
 * Context.
 */
const UserContext = createContext<{ user: IUser | undefined; setUser: Dispatch<IUser | undefined> | undefined }>({
    user: undefined,
    setUser: undefined,
})

/**
 * Provider.
 */
export function UserProvider({ children, user }: { children: ReactNode; user: IUser | undefined }) {
    const [_user, setUser] = useState<IUser | undefined>(user)

    return <UserContext.Provider value={{ user: _user, setUser: setUser }}>{children}</UserContext.Provider>
}

/**
 * Hook.
 */
export function useUser() {
    return useContext(UserContext)
}
