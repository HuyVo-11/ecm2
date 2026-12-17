import { useTranslation } from 'react-i18next'

import Badge from '@/components/Badge/Badge'
import { formatPercent } from '@/utils/formatNumber'

import styles from './ProductBadges.module.scss'

const BADGE_TONES = {
    discount: 'warning',
    hot: 'danger',
    soldOut: 'neutral',
    bestDeals: 'info',
    sale: 'success',
}

// Badges in the top corner of a product card, its nearest positioned ancestor. `badges` is a list
// of { type, rate }, with `rate` for the discount only.
const ProductBadges = ({ badges = [], isSoldOut = false }) => {
    const { t, i18n } = useTranslation()
    const shownBadges = isSoldOut ? [{ type: 'soldOut' }, ...badges] : badges

    if (shownBadges.length === 0) return null

    return (
        <ul className={styles.badges}>
            {shownBadges.map(({ type, rate }) => (
                <li key={type}>
                    <Badge tone={BADGE_TONES[type]}>
                        {t(`productCard.badges.${type}`, {
                            percent: rate && formatPercent(rate, i18n.language),
                        })}
                    </Badge>
                </li>
            ))}
        </ul>
    )
}

export default ProductBadges
