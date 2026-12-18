import { useRef, useState } from 'react'

import RangeHandle from './RangeHandle'

import styles from './RangeSlider.module.scss'

const LOW = 0
const HIGH = 1

// The pair with the handle `index` at `value`. The handles cannot pass each other.
const withValue = ([low, high], index, value) => {
    return index === LOW ? [Math.min(value, high), high] : [low, Math.max(value, low)]
}

// The handle nearest to `value`; null when both are as near, so the direction of a drag decides
const getNearestIndex = ([low, high], value) => {
    const lowDistance = Math.abs(value - low)
    const highDistance = Math.abs(value - high)

    if (lowDistance === highDistance) {
        if (low !== high) return null
        if (value === low) return null
        return value < low ? LOW : HIGH
    }

    return lowDistance < highDistance ? LOW : HIGH
}

// Slider with a handle for each end of a range that goes from 0 to `max`. `values` and `labels` are
// pairs: the low end and the high one. `onChange` gets the new pair while a handle moves, `onCommit`
// once it is released or moved by key. `formatValue` gives the text for screen readers.
// The pointer moves the handle nearest to it, so it can always reach both, even when they meet.
const RangeSlider = ({
    max,
    step,
    values,
    labels,
    formatValue,
    onChange,
    onCommit,
}) => {
    const lineRef = useRef(null)
    const lowRef = useRef(null)
    const highRef = useRef(null)
    // { index, startValue, startValues, values, isWaiting } while the pointer drags. `index` is null
    // until it is known; a touch is `isWaiting` until it moves, so a vertical swipe changes nothing.
    const dragRef = useRef(null)
    const [hoveredIndexes, setHoveredIndexes] = useState([])
    const [low, high] = values
    const getPercent = (value) => `${(value / max) * 100}%`

    const getValueAt = (clientX) => {
        const { left, width } = lineRef.current.getBoundingClientRect()
        const ratio = Math.min(Math.max((clientX - left) / width, 0), 1)
        return Math.round((ratio * max) / step) * step
    }

    const moveTo = (index, value) => {
        const drag = dragRef.current
        drag.values = withValue(drag.values, index, value)
        onChange(drag.values)
    }

    const startMoving = (index) => {
        dragRef.current.index = index
        const input = index === LOW ? lowRef.current : highRef.current
        input.focus({ preventScroll: true })
    }

    // The handle nearest to where the drag started moves to `value`; at a tie, the one on the side
    // the pointer went to
    const startDrag = (value) => {
        const { startValue, startValues } = dragRef.current
        const index = getNearestIndex(startValues, startValue)

        if (index !== null) startMoving(index)
        else if (value !== startValue) startMoving(value < startValue ? LOW : HIGH)
        else return

        moveTo(dragRef.current.index, value)
    }

    // Changes `hoveredIndexes` only when other handles are hovered
    const hover = (indexes) => {
        setHoveredIndexes((prev) => (prev.join() === indexes.join() ? prev : indexes))
    }

    const handlePointerDown = (event) => {
        if (event.button !== 0) return

        // No text selection, and the focus goes to the handle, not to the slider
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        const value = getValueAt(event.clientX)
        const isWaiting = event.pointerType === 'touch'
        dragRef.current = {
            index: null,
            startValue: value,
            startValues: values,
            values,
            isWaiting,
        }

        if (!isWaiting) startDrag(value)
    }

    const handlePointerMove = (event) => {
        const value = getValueAt(event.clientX)
        const drag = dragRef.current

        if (!drag) {
            if (event.pointerType !== 'mouse') return
            const index = getNearestIndex(values, value)
            hover(index === null ? [LOW, HIGH] : [index])
            return
        }

        // A touch that moves on is horizontal: a vertical one is a scroll, which cancels it
        drag.isWaiting = false
        if (drag.index === null) startDrag(value)
        else moveTo(drag.index, value)
    }

    const handlePointerUp = (event) => {
        const drag = dragRef.current
        dragRef.current = null
        if (!drag) return

        // A tap moves the nearest handle there
        if (drag.isWaiting) {
            dragRef.current = drag
            startDrag(getValueAt(event.clientX))
            dragRef.current = null
        }

        if (drag.index !== null) onCommit(drag.values)
    }

    // The browser took the pointer, e.g. to scroll: nothing is applied and the handles go back
    const handlePointerCancel = () => {
        const drag = dragRef.current
        dragRef.current = null
        if (drag?.index !== null && drag?.index !== undefined) onChange(drag.startValues)
    }

    return (
        // The pointer only adds to the handles, which are real controls for the keyboard
        <div
            className={styles.slider}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onPointerLeave={() => hover([])}
        >
            <div ref={lineRef} className={styles.line}>
                <div
                    className={styles.chosenPart}
                    style={{ left: getPercent(low), width: getPercent(high - low) }}
                />
            </div>
            <RangeHandle
                ref={lowRef}
                min={0}
                max={max}
                step={step}
                value={low}
                aria-label={labels[LOW]}
                aria-valuetext={formatValue(low)}
                isHovered={hoveredIndexes.includes(LOW)}
                onMove={(value) => onChange(withValue(values, LOW, value))}
                onRelease={(value) => onCommit(withValue(values, LOW, value))}
            />
            <RangeHandle
                ref={highRef}
                min={0}
                max={max}
                step={step}
                value={high}
                aria-label={labels[HIGH]}
                aria-valuetext={formatValue(high)}
                isHovered={hoveredIndexes.includes(HIGH)}
                onMove={(value) => onChange(withValue(values, HIGH, value))}
                onRelease={(value) => onCommit(withValue(values, HIGH, value))}
            />
        </div>
    )
}

export default RangeSlider
