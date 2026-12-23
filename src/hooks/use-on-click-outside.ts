import { useEffect } from 'react'
import type { RefObject } from 'react'

export const useOnClickOutside = (refs: RefObject<HTMLElement | null>[], handler: (event: MouseEvent) => unknown) => {
    useEffect(() => {
        const listener = (event: MouseEvent) => {
            for (const ref of refs) {
                if (!ref.current || ref.current.contains(event.target as Node)) {
                    return
                }
            }
            handler(event)
        }
        document.addEventListener('mousedown', listener)
        return () => {
            document.removeEventListener('mousedown', listener)
        }
    }, [refs, handler])
}
