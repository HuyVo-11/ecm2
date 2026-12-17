import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const NewsPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('news.title')} />
}

export default NewsPage
