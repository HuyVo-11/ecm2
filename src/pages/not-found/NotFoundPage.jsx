import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import PageContent from '@/components/PageContent/PageContent'

import styles from './NotFoundPage.module.scss'

const NotFoundPage = () => {
    const { t } = useTranslation()

    return (
        <PageContent title={t('notFound.title')}>
            <Link to="/" className={styles.homeLink}>
                {t('notFound.homeLink')}
            </Link>
        </PageContent>
    )
}

export default NotFoundPage
