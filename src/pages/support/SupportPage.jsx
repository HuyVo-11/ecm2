import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const SupportPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('support.title')} />
}

export default SupportPage
