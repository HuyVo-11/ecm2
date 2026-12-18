import { useTranslation } from 'react-i18next'

import { FEATURED_PRODUCT_TYPES } from '../constants'
import { fetchFeaturedProducts } from '../api'
import ProductSection from './ProductSection/ProductSection'

// `aside` are the banners beside the products
const FeaturedProducts = ({ aside }) => {
    const { t } = useTranslation()

    return (
        <ProductSection
            title={t('products.featuredTitle')}
            load={fetchFeaturedProducts}
            types={FEATURED_PRODUCT_TYPES}
            browsePath="/products"
            aside={aside}
            isAsideFirst
        />
    )
}

export default FeaturedProducts
