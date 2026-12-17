import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const SearchPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('search.title')} />
}

export default SearchPage
