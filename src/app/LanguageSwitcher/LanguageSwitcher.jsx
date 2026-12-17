import { useTranslation } from 'react-i18next'

import { changeLanguage } from '@/i18n'
import { LANGUAGES } from '@/i18n/language'

import styles from './LanguageSwitcher.module.scss'

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()

  return (
    <div role="group" aria-label={t('languageSwitcher.label')} className={styles.languageSwitcher}>
      {LANGUAGES.map((language) => {
        const isActive = language === i18n.language

        return (
          <button
            key={language}
            type="button"
            lang={language}
            aria-pressed={isActive}
            className={`${styles.option} ${isActive ? styles.isActive : ''}`}
            onClick={() => changeLanguage(language)}
          >
            {t(`languageSwitcher.${language}`)}
          </button>
        )
      })}
    </div>
  )
}
