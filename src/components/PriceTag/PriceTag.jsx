import { useTranslation } from 'react-i18next'

import { formatPrice } from '@/utils/formatPrice'

import styles from './PriceTag.module.scss'

const VARIANT_CLASSES = {
    accent: styles.isAccent,
    large: styles.isLarge,
    total: styles.isTotal,
    boxed: styles.isBoxed,
    highlighted: styles.isHighlighted,
}

// A price, with the old price struck through before it when there is one. `hasCurrencyCode` adds
// the code after the amount ("$99 USD"), `hasCents` always shows the cents.
const PriceTag = ({
    price,
    oldPrice,
    currency,
    variant = 'accent',
    hasCents,
    hasCurrencyCode = false,
}) => {
    const { t } = useTranslation()
    const amount = formatPrice(price, currency, { hasCents })

    return (
        <span className={`${styles.priceTag} ${VARIANT_CLASSES[variant]}`}>
            {oldPrice && <del className={styles.oldPrice}>{formatPrice(oldPrice, currency)}</del>}
            <span>
                {hasCurrencyCode ? t('price.withCurrency', { price: amount, currency }) : amount}
            </span>
        </span>
    )
}

export default PriceTag
