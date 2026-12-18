import { useTranslation } from 'react-i18next'

import { getCategoryPath } from '@/utils/paths'

import { COMPUTER_ACCESSORY_TYPES } from '../constants'
import { fetchComputerAccessories } from '../api'
import ProductSection from './ProductSection/ProductSection'

// `aside` are the banners beside the products
const ComputerAccessories = ({ aside }) => {
    const { t } = useTranslation()

    return (
        <ProductSection
            title={t('products.accessoriesTitle')}
            load={fetchComputerAccessories}
            types={COMPUTER_ACCESSORY_TYPES}
            browsePath={getCategoryPath('computer-accessories')}
            aside={aside}
        />
    )
}

export default ComputerAccessories
