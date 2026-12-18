import { useContext, useLayoutEffect } from 'react'
import { useLocation } from 'react-router'

import { SCROLL_RESTORE_TIMEOUT_MS, SCROLL_TAKEOVER_EVENTS } from '@/constants'

import { RouterContext } from './RouterContext'

// `ScrollRestoration` scrolls once, when the page is shown. On back and forward the page may still
// be too short then, because its code or products load: this repeats it as the page grows, until
// the shopper does something, another page opens or the time is over.
export const useSteadyScroll = () => {
    const router = useContext(RouterContext)
    const { key: locationKey } = useLocation()

    // Layout effect: it stops before the next page is painted, so it never scrolls that page
    useLayoutEffect(() => {
        const top = router.state.restoreScrollPosition
        if (typeof top !== 'number') return undefined

        const observer = new ResizeObserver(() => window.scrollTo(0, top))

        const stop = () => {
            observer.disconnect()
            clearTimeout(timerId)
            SCROLL_TAKEOVER_EVENTS.forEach((type) => window.removeEventListener(type, stop))
        }

        const timerId = setTimeout(stop, SCROLL_RESTORE_TIMEOUT_MS)
        observer.observe(document.body)
        SCROLL_TAKEOVER_EVENTS.forEach((type) => {
            window.addEventListener(type, stop, { passive: true })
        })

        return stop
    }, [router, locationKey])
}
