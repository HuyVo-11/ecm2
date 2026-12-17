import { StarIcon } from '@phosphor-icons/react/Star'
import { useTranslation } from 'react-i18next'

import { formatNumber } from '@/utils/formatNumber'

import styles from './Rating.module.scss'

const STARS = [1, 2, 3, 4, 5]
const STAR_SIZES = { small: 16, large: 20 }

// Stars out of five and the number of reviews
const Rating = ({ value, reviewCount, size = 'small' }) => {
    const { t, i18n } = useTranslation()
    const count = formatNumber(reviewCount, i18n.language)

    return (
        <div
            role="img"
            aria-label={t('rating.label', {
                value: formatNumber(value, i18n.language),
                total: STARS.length,
                reviews: count,
            })}
            className={`${styles.rating} ${size === 'large' ? styles.isLarge : ''}`}
        >
            <span className={styles.stars}>
                {STARS.map((star) => (
                    <StarIcon
                        key={star}
                        size={STAR_SIZES[size]}
                        weight={star <= value ? 'fill' : 'regular'}
                        className={star <= value ? styles.filledStar : styles.emptyStar}
                    />
                ))}
            </span>
            <span className={styles.count}>({count})</span>
        </div>
    )
}

export default Rating
