import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const ComparePage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('compare.title')} />
}

export default ComparePage
