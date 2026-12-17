import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import PriceTag from '@/components/PriceTag/PriceTag'
import ProductBadges from '@/components/ProductBadges/ProductBadges'
import Rating from '@/components/Rating/Rating'
import { AddToCartButton } from '@/features/cart'
import { WishlistButton } from '@/features/wishlist'
import { getProductPath } from '@/utils/paths'

import ViewProductButton from '../ViewProductButton'

import styles from './BestDealCard.module.scss'

// The large product of Best Deals, with its description and its buttons always visible
const BestDealCard = ({ product, currency }) => {
    const { i18n } = useTranslation()
    const { id, name, image, price, oldPrice, rating, reviewCount, badges, isSoldOut } = product
    const path = getProductPath(id)
    const description = product.description?.[i18n.language]

    return (
        <article className={styles.card}>
            <ProductBadges badges={badges} isSoldOut={isSoldOut} />
            {/* The name below is the same link: one of them is enough for keyboards and screen readers */}
            <Link
                to={path}
                tabIndex={-1}
                aria-hidden="true"
                className={styles.imageLink}
            >
                <img
                    loading="lazy"
                    src={image}
                    alt=""
                    width="280"
                    height="268"
                    className={styles.image}
                />
            </Link>
            <div className={styles.info}>
                {rating !== undefined && (
                    <Rating
                        value={rating}
                        reviewCount={reviewCount}
                        size="large"
                    />
                )}
                <h3>
                    <Link to={path} className={styles.name}>
                        {name}
                    </Link>
                </h3>
                <PriceTag
                    price={price}
                    oldPrice={oldPrice}
                    currency={currency}
                    variant="large"
                />
                {description && <p className={styles.description}>{description}</p>}
                <div className={styles.actions}>
                    <WishlistButton product={product} variant="soft" />
                    <div className={styles.addToCart}>
                        <AddToCartButton product={product} />
                    </div>
                    <ViewProductButton product={product} variant="soft" />
                </div>
            </div>
        </article>
    )
}

export default BestDealCard
