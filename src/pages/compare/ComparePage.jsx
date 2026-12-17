import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function ComparePage() {
  const { t } = useTranslation()

  return <PageContent title={t('compare.title')} />
}
