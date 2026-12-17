import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

const AccountPage = () => {
    const { t } = useTranslation()

    return <PageContent title={t('account.title')} />
}

export default AccountPage
