const MINUTE = 60
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

// 90061 → { days: 1, hours: 1, minutes: 1, seconds: 1 }
export const getTimeParts = (totalSeconds) => {
    return {
        days: Math.floor(totalSeconds / DAY),
        hours: Math.floor((totalSeconds % DAY) / HOUR),
        minutes: Math.floor((totalSeconds % HOUR) / MINUTE),
        seconds: totalSeconds % MINUTE,
    }
}
