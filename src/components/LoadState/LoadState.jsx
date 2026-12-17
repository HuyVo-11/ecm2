import { useTranslation } from 'react-i18next'

import styles from './LoadState.module.scss'

// What a section shows while its data is not there: a loading message, or an error with "Retry".
const LoadState = ({ status, errorMessage, onRetry }) => {
    const { t } = useTranslation()

    if (status === 'loading') {
        return (
            <p role="status" className={styles.message}>
                {t('loadState.loading')}
            </p>
        )
    }

    return (
        <div role="alert" className={styles.message}>
            <p>{errorMessage}</p>
            <button
                type="button"
                className={styles.retry}
                onClick={onRetry}
            >
                {t('loadState.retry')}
            </button>
        </div>
    )
}

export default LoadState
