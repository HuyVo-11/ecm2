import { useTranslation } from 'react-i18next'

import styles from './PageLoading.module.scss'

export default function PageLoading() {
  const { t } = useTranslation()

  return (
    <p role="status" className={styles.message}>
      {t('pageLoading.message')}
    </p>
  )
}
