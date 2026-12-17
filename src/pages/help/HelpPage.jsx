import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const HelpPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('help.title')} />
}

export default HelpPage
