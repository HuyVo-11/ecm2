import styles from './Badge.module.scss'

const TONE_CLASSES = {
    warning: styles.isWarning,
    danger: styles.isDanger,
    neutral: styles.isNeutral,
    info: styles.isInfo,
    success: styles.isSuccess,
}

// Small colored label
const Badge = ({ tone = 'neutral', children }) => {
    return <span className={`${styles.badge} ${TONE_CLASSES[tone]}`}>{children}</span>
}

export default Badge
