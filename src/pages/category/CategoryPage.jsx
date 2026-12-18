import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'

import { ShopHeading } from '@/features/shop'

const CategoryPage = () => {
    const { t } = useTranslation()
    const { slug } = useParams()
    const name = t([`catalog.categories.${slug}`, 'catalog.fallback.category'])

    return <ShopHeading title={name} step={name} />
}

export default CategoryPage
