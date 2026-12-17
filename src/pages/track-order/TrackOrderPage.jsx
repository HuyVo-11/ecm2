import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const TrackOrderPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('trackOrder.title')} />
}

export default TrackOrderPage
