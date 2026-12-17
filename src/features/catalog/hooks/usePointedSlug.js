import { useEffect, useRef, useState } from 'react'

// Slug of the category pointed at, null at first. `pointAt` switches at once, or after `delay` ms
// unless `cancelPoint` or another `pointAt` comes first.
export const usePointedSlug = () => {
    const [pointedSlug, setPointedSlug] = useState(null)
    const timerRef = useRef(null)

    useEffect(() => () => clearTimeout(timerRef.current), [])

    const cancelPoint = () => clearTimeout(timerRef.current)

    const pointAt = (slug, delay = 0) => {
        cancelPoint()
        if (delay === 0) setPointedSlug(slug)
        else timerRef.current = setTimeout(() => setPointedSlug(slug), delay)
    }

    return { pointedSlug, pointAt, cancelPoint }
}
