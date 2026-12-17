import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const ProductsPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('products.title')} />
}

export default ProductsPage
