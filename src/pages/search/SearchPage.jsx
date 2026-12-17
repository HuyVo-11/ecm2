import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function SearchPage() {
  const { t } = useTranslation()

  return <PageContent title={t('search.title')} />
}
