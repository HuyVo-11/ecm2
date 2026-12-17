import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function AccountPage() {
  const { t } = useTranslation()

  return <PageContent title={t('account.title')} />
}
