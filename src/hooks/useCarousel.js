import { useCallback, useLayoutEffect, useRef, useState } from 'react'

import { SCROLL_END_DELAY_MS } from '@/constants'

// Distance between the starts of two neighboring items of the row
const getStep = (track) => {
    const [first, second] = track.children

    if (!second) return track.clientWidth || 1

    return second.getBoundingClientRect().left - first.getBoundingClientRect().left || 1
}

// State of a row of equally wide items that scrolls sideways and snaps to them. `index` is the first
// item in view, `lastIndex` the highest it can get. Swipes move the row by themselves; the state
// follows when they end. `goTo` changes it at once, so quick clicks add up.
export const useCarousel = () => {
    const trackRef = useRef(null)
    const timerRef = useRef(null)
    const [position, setPosition] = useState({ index: 0, lastIndex: 0 })

    const measure = useCallback(() => {
        const track = trackRef.current
        // A timer or observer can still call it while the carousel leaves the page
        if (!track) return

        const step = getStep(track)
        const lastIndex = Math.round((track.scrollWidth - track.clientWidth) / step)
        const index = Math.min(Math.round(track.scrollLeft / step), lastIndex)

        setPosition((prev) =>
            prev.index === index && prev.lastIndex === lastIndex ? prev : { index, lastIndex },
        )
    }, [])

    // Layout effect: the observer stops before the next page is painted
    useLayoutEffect(() => {
        const observer = new ResizeObserver(measure)
        observer.observe(trackRef.current)

        return () => {
            observer.disconnect()
            clearTimeout(timerRef.current)
        }
    }, [measure])

    const handleScroll = () => {
        clearTimeout(timerRef.current)
        timerRef.current = setTimeout(measure, SCROLL_END_DELAY_MS)
    }

    const goTo = (index) => {
        const track = trackRef.current

        setPosition((prev) => ({ ...prev, index }))
        track.scrollTo({ left: index * getStep(track) })
    }

    return { ...position, trackRef, handleScroll, goTo }
}
