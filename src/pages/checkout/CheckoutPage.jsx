import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const CheckoutPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('checkout.title')} />
}

export default CheckoutPage
