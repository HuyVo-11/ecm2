import { useTranslation } from 'react-i18next'

import { ShopHeading } from '@/features/shop'

const SearchPage = () => {
    const { t } = useTranslation()
    const title = t('shop.searchResults')

    return <ShopHeading title={title} step={title} />
}

export default SearchPage
