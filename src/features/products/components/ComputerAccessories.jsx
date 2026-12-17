import { useTranslation } from 'react-i18next'

import { getCategoryPath } from '@/utils/paths'

import { fetchComputerAccessories } from '../api'
import ProductSection from './ProductSection/ProductSection'

const TYPES = ['keyboardMouse', 'headphone', 'webcam', 'printer']

// `aside` are the banners beside the products
const ComputerAccessories = ({ aside }) => {
    const { t } = useTranslation()

    return (
        <ProductSection
            title={t('products.accessoriesTitle')}
            load={fetchComputerAccessories}
            types={TYPES}
            browsePath={getCategoryPath('computer-accessories')}
            aside={aside}
        />
    )
}

export default ComputerAccessories
