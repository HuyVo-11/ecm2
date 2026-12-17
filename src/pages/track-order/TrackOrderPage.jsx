import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function TrackOrderPage() {
  const { t } = useTranslation()

  return <PageContent title={t('trackOrder.title')} />
}
