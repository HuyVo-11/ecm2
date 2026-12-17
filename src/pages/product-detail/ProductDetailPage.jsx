import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const ProductDetailPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('productDetail.title')} />
}

export default ProductDetailPage
