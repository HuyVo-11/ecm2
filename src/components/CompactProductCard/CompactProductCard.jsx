import { Link } from 'react-router'

import PriceTag from '@/components/PriceTag/PriceTag'
import { getProductPath } from '@/utils/paths'

import styles from './CompactProductCard.module.scss'

// One-row card: picture, name and price in one link. Lazy: it also sits in hidden or far-down parts.
const CompactProductCard = ({ product, currency }) => {
    const { id, name, image, price, oldPrice } = product

    return (
        <Link to={getProductPath(id)} className={styles.card}>
            <img
                loading="lazy"
                src={image}
                alt=""
                width="80"
                height="80"
                className={styles.image}
            />
            <span className={styles.info}>
                <span className={styles.name}>{name}</span>
                <PriceTag
                    price={price}
                    oldPrice={oldPrice}
                    currency={currency}
                />
            </span>
        </Link>
    )
}

export default CompactProductCard
