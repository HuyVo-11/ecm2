import styles from './BannerTag.module.scss'

const TONE_CLASSES = {
    info: styles.isInfo,
    warning: styles.isWarning,
    translucent: styles.isTranslucent,
}

// Label on a banner; "translucent" is for dark backgrounds
const BannerTag = ({ tone = 'info', size = 'medium', children }) => {
    return (
        <span
            className={
                `${styles.tag} ${TONE_CLASSES[tone]} ${size === 'large' ? styles.isLarge : ''}`
            }
        >
            {children}
        </span>
    )
}

export default BannerTag
