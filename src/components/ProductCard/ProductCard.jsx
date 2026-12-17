import { Link } from 'react-router'

import PriceTag from '@/components/PriceTag/PriceTag'
import ProductBadges from '@/components/ProductBadges/ProductBadges'
import Rating from '@/components/Rating/Rating'
import { getProductPath } from '@/utils/paths'

import styles from './ProductCard.module.scss'

const VARIANT_CLASSES = {
    card: styles.isCard,
    cell: styles.isCell,
}

// `actions` are the round buttons over the picture: shown on hover or keyboard focus, and always on
// devices without hover. The "cell" variant has no border of its own, for a grid that draws the
// lines between its cells.
const ProductCard = ({ product, currency, variant = 'card', actions }) => {
    const { id, name, image, price, oldPrice, rating, reviewCount, badges, isSoldOut } = product
    const path = getProductPath(id)

    return (
        <article className={`${styles.product} ${VARIANT_CLASSES[variant]}`}>
            <ProductBadges badges={badges} isSoldOut={isSoldOut} />
            <div className={styles.media}>
                {/* The name below is the same link: one of them is enough for keyboards and screen readers */}
                <Link
                    to={path}
                    tabIndex={-1}
                    aria-hidden="true"
                >
                    <img
                        loading="lazy"
                        src={image}
                        alt=""
                        width="202"
                        height="172"
                        className={styles.image}
                    />
                </Link>
                {actions && <div className={styles.actions}>{actions}</div>}
            </div>
            <div className={styles.info}>
                {rating !== undefined && <Rating value={rating} reviewCount={reviewCount} />}
                <h3>
                    <Link to={path} className={styles.name}>
                        {name}
                    </Link>
                </h3>
                <PriceTag
                    price={price}
                    oldPrice={oldPrice}
                    currency={currency}
                />
            </div>
        </article>
    )
}

export default ProductCard
