import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function CartPage() {
  const { t } = useTranslation()

  return <PageContent title={t('cart.title')} />
}
