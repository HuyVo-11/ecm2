import { useCallback, useMemo, useState } from 'react'

import { WishlistContext } from '../WishlistContext'

// Kept only here: the list is empty again when the page is reloaded
const WishlistProvider = ({ children }) => {
    const [savedIds, setSavedIds] = useState(() => new Set())

    const toggleSaved = useCallback((id) => {
        setSavedIds((prev) => {
            const next = new Set(prev)
            if (!next.delete(id)) next.add(id)
            return next
        })
    }, [])

    const value = useMemo(() => ({ savedIds, toggleSaved }), [savedIds, toggleSaved])

    return <WishlistContext value={value}>{children}</WishlistContext>
}

export default WishlistProvider
