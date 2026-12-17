import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher'

import styles from './Header.module.scss'

const NAV_LINKS = [
  { to: '/products', labelKey: 'products.title' },
  { to: '/cart', labelKey: 'cart.title' },
  { to: '/account', labelKey: 'account.title' },
]

export default function Header() {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.siteName}>
          ecm2
        </Link>
        <nav aria-label={t('header.navLabel')}>
          <ul className={styles.navList}>
            {NAV_LINKS.map(({ to, labelKey }) => (
              <li key={to}>
                <Link to={to} className={styles.navLink}>
                  {t(labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
