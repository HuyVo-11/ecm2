import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const CartPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('cart.title')} />
}

export default CartPage
