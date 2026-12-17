import { useTranslation } from 'react-i18next'

import { fetchFeaturedProducts } from '../api'
import ProductSection from './ProductSection/ProductSection'

const TYPES = ['smartphone', 'laptop', 'headphone', 'tv']

// `aside` are the banners beside the products
const FeaturedProducts = ({ aside }) => {
    const { t } = useTranslation()

    return (
        <ProductSection
            title={t('products.featuredTitle')}
            load={fetchFeaturedProducts}
            types={TYPES}
            browsePath="/products"
            aside={aside}
            isAsideFirst
        />
    )
}

export default FeaturedProducts
