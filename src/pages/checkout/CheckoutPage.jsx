import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function CheckoutPage() {
  const { t } = useTranslation()

  return <PageContent title={t('checkout.title')} />
}
