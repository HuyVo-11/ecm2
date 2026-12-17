import { DAY_IN_SECONDS, HOUR_IN_SECONDS, MINUTE_IN_SECONDS } from '@/constants'

// 90061 → { days: 1, hours: 1, minutes: 1, seconds: 1 }
export const getTimeParts = (totalSeconds) => {
    return {
        days: Math.floor(totalSeconds / DAY_IN_SECONDS),
        hours: Math.floor((totalSeconds % DAY_IN_SECONDS) / HOUR_IN_SECONDS),
        minutes: Math.floor((totalSeconds % HOUR_IN_SECONDS) / MINUTE_IN_SECONDS),
        seconds: totalSeconds % MINUTE_IN_SECONDS,
    }
}
