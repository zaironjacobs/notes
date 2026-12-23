import {
    Content,
    InitialsText,
    InitialsWrapper,
    MenuLi,
    MenuLiDiv,
    MenuUl,
    Overlay,
} from '@/components/Layout/Menu/MenuStyled'
import Link from 'next/link'
import { useOnClickOutside } from '@/hooks/use-on-click-outside'
import { Dispatch, SetStateAction, useMemo, useRef } from 'react'
import { logout } from '@/services/api/auth'
import { useUser } from '@/providers/user'
import { useRouter } from 'next/navigation'
import { Path } from '@/constants/path'

interface IMenuProps {
    menuOpen: boolean
    setMenuOpen: Dispatch<SetStateAction<boolean>>
}

export const Menu = ({ menuOpen, setMenuOpen }: IMenuProps) => {
    const router = useRouter()
    const menuNode = useRef<HTMLElement | null>(null)
    useOnClickOutside([menuNode], () => setMenuOpen(false))
    const { user, setUser } = useUser()

    const initials = useMemo(() => {
        if (user && user.firstName && user.firstName) {
            return user.firstName.charAt(0).toUpperCase() + user.lastName.charAt(0).toUpperCase()
        } else {
            return 'You'
        }
    }, [user])

    function closeMenu() {
        setMenuOpen(false)
    }

    async function onLogoutClick() {
        closeMenu()
        await logout()
        if (setUser) setUser(undefined)
        router.push(Path.LOGIN)
    }

    return (
        <>
            <Content menuOpen={menuOpen} ref={menuNode}>
                <InitialsWrapper>
                    <InitialsText>
                        <span>{initials}</span>
                    </InitialsText>
                </InitialsWrapper>
                <MenuUl>
                    {user && (
                        <>
                            <MenuLi onClick={closeMenu}>
                                <Link href={Path.NOTES}>
                                    <MenuLiDiv>My notes</MenuLiDiv>
                                </Link>
                            </MenuLi>
                            <MenuLi onClick={async () => await onLogoutClick()}>
                                <MenuLiDiv>Logout</MenuLiDiv>
                            </MenuLi>
                        </>
                    )}
                    {!user && (
                        <>
                            <MenuLi onClick={closeMenu}>
                                <Link href={Path.LOGIN}>
                                    <MenuLiDiv>Login</MenuLiDiv>
                                </Link>
                            </MenuLi>
                            <MenuLi onClick={closeMenu}>
                                <Link href={Path.SIGN_UP}>
                                    <MenuLiDiv>Sign Up</MenuLiDiv>
                                </Link>
                            </MenuLi>
                        </>
                    )}
                </MenuUl>
            </Content>
            <Overlay menuOpen={menuOpen} />
        </>
    )
}
