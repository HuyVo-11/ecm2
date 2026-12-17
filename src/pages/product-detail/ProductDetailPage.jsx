import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

export default function ProductDetailPage() {
  const { t } = useTranslation()

  return <PageContent title={t('productDetail.title')} />
}
