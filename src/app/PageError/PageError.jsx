import { useTranslation } from 'react-i18next'

import PageContent from '@/components/PageContent/PageContent'

import styles from './PageError.module.scss'

const PageError = () => {
    const { t } = useTranslation()

    return (
        <PageContent title={t('pageError.title')}>
            <p role="alert">{t('pageError.message')}</p>
            <button
                type="button"
                className={styles.retry}
                onClick={() => window.location.reload()}
            >
                {t('pageError.retry')}
            </button>
        </PageContent>
    )
}

export default PageError
