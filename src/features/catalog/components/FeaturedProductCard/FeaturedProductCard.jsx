import { Link } from 'react-router'

import PriceTag from '@/components/PriceTag/PriceTag'
import { getProductPath } from '@/utils/paths'

import styles from './FeaturedProductCard.module.scss'

export default function FeaturedProductCard({ product, currency }) {
  const { id, name, image, price, oldPrice } = product

  return (
    <Link to={getProductPath(id)} className={styles.card}>
      {/* Lazy: not downloaded while the panel is hidden, below desktop */}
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
        <PriceTag price={price} oldPrice={oldPrice} currency={currency} />
      </span>
    </Link>
  )
}
