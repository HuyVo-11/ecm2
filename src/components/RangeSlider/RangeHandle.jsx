import { useEffect, useRef } from 'react'

import styles from './RangeSlider.module.scss'

// One handle of `RangeSlider`, for the keyboard and screen readers; the pointer is handled by the
// slider. React's `onChange` runs on every move; the browser's own "change" event comes once the
// handle is moved by a key.
const RangeHandle = ({
    ref,
    isHovered,
    onMove,
    onRelease,
    ...inputProps
}) => {
    const isKeyHeldRef = useRef(false)

    useEffect(() => {
        const input = ref.current

        const handleRelease = () => {
            if (!isKeyHeldRef.current) onRelease(Number(input.value))
        }

        input.addEventListener('change', handleRelease)
        return () => input.removeEventListener('change', handleRelease)
    }, [ref, onRelease])

    const handleKeyDown = (event) => {
        isKeyHeldRef.current = event.repeat
    }

    // A key held down moves the handle many times, which counts as one move
    const handleKeyEnd = (event) => {
        if (!isKeyHeldRef.current) return
        isKeyHeldRef.current = false
        onRelease(Number(event.target.value))
    }

    return (
        <input
            ref={ref}
            type="range"
            className={`${styles.handle} ${isHovered ? styles.isHovered : ''}`}
            onChange={(event) => onMove(Number(event.target.value))}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyEnd}
            onBlur={handleKeyEnd}
            {...inputProps}
        />
    )
}

export default RangeHandle
