import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const AboutPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('about.title')} />
}

export default AboutPage
