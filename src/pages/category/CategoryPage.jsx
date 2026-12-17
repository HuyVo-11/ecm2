import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const CategoryPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('category.title')} />
}

export default CategoryPage
