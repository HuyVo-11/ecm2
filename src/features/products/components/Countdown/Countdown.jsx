import { useTranslation } from 'react-i18next'

import { formatTwoDigits } from '@/utils/formatNumber'

import { useCountdown } from '../../hooks/useCountdown'
import { getTimeParts } from '../../timeParts'

import styles from './Countdown.module.scss'

// Time left until the deals end. Renders every second, so it holds nothing else.
const Countdown = ({ endsAt }) => {
    const { t, i18n } = useTranslation()
    const secondsLeft = useCountdown(endsAt)

    if (secondsLeft === 0) return <p className={styles.label}>{t('products.bestDeals.ended')}</p>

    const { days, hours, minutes, seconds } = getTimeParts(secondsLeft)

    return (
        <div className={styles.countdown}>
            <span className={styles.label}>{t('products.bestDeals.endsIn')}</span>
            <span role="timer" className={styles.time}>
                {t('products.bestDeals.timeLeft', {
                    days: formatTwoDigits(days, i18n.language),
                    hours: formatTwoDigits(hours, i18n.language),
                    minutes: formatTwoDigits(minutes, i18n.language),
                    seconds: formatTwoDigits(seconds, i18n.language),
                })}
            </span>
        </div>
    )
}

export default Countdown
