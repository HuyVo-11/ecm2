import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function AboutPage() {
  const { t } = useTranslation()

  return <PageContent title={t('about.title')} />
}
