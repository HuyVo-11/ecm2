import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'

// Open state of a popup. It closes with a click outside `rootRef`, Escape, a page change or focus
// moving out of `rootRef`. Opening another popup is a click outside this one, so only one is open
// at a time. `dismiss` closes it and returns focus to its button.
export const usePopup = () => {
    const { key: locationKey } = useLocation()
    const [popup, setPopup] = useState({ isOpen: false, locationKey })
    const rootRef = useRef(null)
    const buttonRef = useRef(null)
    const isOpen = popup.isOpen && popup.locationKey === locationKey

    // Forget the open state for good, so going back to the old page does not open the popup again
    if (popup.locationKey !== locationKey) setPopup({ isOpen: false, locationKey })

    const close = useCallback(() => setPopup((prev) => ({ ...prev, isOpen: false })), [])

    const dismiss = useCallback(() => {
        close()
        buttonRef.current.focus()
    }, [close])

    useEffect(() => {
        if (!isOpen) return undefined

        const root = rootRef.current

        const handleClick = (event) => {
            if (!root.contains(event.target)) close()
        }

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') dismiss()
        }

        // No `relatedTarget`: focus goes to nothing, e.g. a click on plain text or another window
        const handleFocusOut = (event) => {
            if (event.relatedTarget && !root.contains(event.relatedTarget)) close()
        }

        // Capture: runs before the click can remove its own target from the page
        document.addEventListener('click', handleClick, true)
        document.addEventListener('keydown', handleKeyDown)
        root.addEventListener('focusout', handleFocusOut)

        return () => {
            document.removeEventListener('click', handleClick, true)
            document.removeEventListener('keydown', handleKeyDown)
            root.removeEventListener('focusout', handleFocusOut)
        }
    }, [isOpen, close, dismiss])

    const toggle = () => setPopup((prev) => ({ ...prev, isOpen: !prev.isOpen }))

    return { isOpen, toggle, dismiss, rootRef, buttonRef }
}
