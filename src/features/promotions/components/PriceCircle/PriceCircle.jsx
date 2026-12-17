import { formatPrice } from '@/utils/formatPrice'

import styles from './PriceCircle.module.scss'

const SIZE_CLASSES = {
    small: styles.isSmall,
    medium: styles.isMedium,
    large: styles.isLarge,
}

// Price in a round sticker: blue, or light with a white border in the large size
const PriceCircle = ({ price, currency, size = 'medium' }) => {
    return (
        <p className={`${styles.circle} ${SIZE_CLASSES[size]}`}>{formatPrice(price, currency)}</p>
    )
}

export default PriceCircle
