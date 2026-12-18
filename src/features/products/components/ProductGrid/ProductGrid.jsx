import StoreProductCard from '../StoreProductCard'

import styles from './ProductGrid.module.scss'

// Product cards, two to four in a row by the screen size
const ProductGrid = ({ products, currency }) => {
    return (
        <ul className={styles.grid}>
            {products.map((product) => (
                <li key={product.id} className={styles.item}>
                    <StoreProductCard product={product} currency={currency} />
                </li>
            ))}
        </ul>
    )
}

export default ProductGrid
