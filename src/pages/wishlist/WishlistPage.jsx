import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const WishlistPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('wishlist.title')} />
}

export default WishlistPage
