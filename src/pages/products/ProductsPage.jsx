import { useTranslation } from 'react-i18next'

import { ShopHeading } from '@/features/shop'

const ProductsPage = () => {
    const { t } = useTranslation()

    return <ShopHeading title={t('products.title')} />
}

export default ProductsPage
