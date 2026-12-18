import { useEffect, useState } from 'react'

import { SECOND_IN_MS } from '../constants'

const getSecondsLeft = (endsAt) => Math.max(0, Math.ceil((endsAt - Date.now()) / SECOND_IN_MS))

// Whole seconds until `endsAt`, a time in ms. Always read from the clock: browsers slow down timers
// in background tabs, so it is also read again as soon as the tab is back. Stops at zero.
export const useCountdown = (endsAt) => {
    const [secondsLeft, setSecondsLeft] = useState(() => getSecondsLeft(endsAt))

    useEffect(() => {
        let timerId

        const tick = () => {
            clearTimeout(timerId)
            setSecondsLeft(getSecondsLeft(endsAt))

            const timeLeft = endsAt - Date.now()
            // Until the next whole second, so no second is skipped or shown twice as long
            if (timeLeft > 0) timerId = setTimeout(tick, timeLeft % SECOND_IN_MS || SECOND_IN_MS)
        }

        const handleVisibilityChange = () => {
            if (!document.hidden) tick()
        }

        tick()
        document.addEventListener('visibilitychange', handleVisibilityChange)

        return () => {
            clearTimeout(timerId)
            document.removeEventListener('visibilitychange', handleVisibilityChange)
        }
    }, [endsAt])

    return secondsLeft
}
