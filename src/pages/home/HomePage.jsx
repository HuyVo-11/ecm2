import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function HomePage() {
  const { t } = useTranslation()

  return <PageContent title={t('home.title')} />
}
