import { CaretDownIcon } from '@phosphor-icons/react/CaretDown'
import { PhoneCallIcon } from '@phosphor-icons/react/PhoneCall'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'

import MenuLink from '@/components/MenuLink/MenuLink'
import Popup from '@/components/Popup/Popup'
import { CategoryMenu, useCategories } from '@/features/catalog'

import { HEADER_PHONE } from '../../contactInfo'
import { HEADER_LINKS } from '../headerLinks'

import styles from './BottomBar.module.scss'

const BottomBar = () => {
    const { t } = useTranslation()
    const { status, categories, reload } = useCategories()

    return (
        <div className={styles.bottomBar}>
            <div className={styles.inner}>
                <nav className={styles.nav} aria-label={t('header.navLabel')}>
                    <Popup
                        button={
                            <>
                                {t('header.allCategories')}
                                <CaretDownIcon
                                    size={16}
                                    className={styles.caret}
                                    aria-hidden="true"
                                />
                            </>
                        }
                        buttonClassName={styles.categoryButton}
                        panelClassName={styles.categoryPanel}
                    >
                        <CategoryMenu
                            status={status}
                            categories={categories}
                            onRetry={reload}
                        />
                        <ul className={styles.menuLinks}>
                            {HEADER_LINKS.map(({ to, labelKey, Icon }) => (
                                <li key={to}>
                                    <MenuLink to={to}>
                                        <Icon size={20} aria-hidden="true" />
                                        {t(labelKey)}
                                    </MenuLink>
                                </li>
                            ))}
                        </ul>
                    </Popup>
                    <ul className={styles.links}>
                        {HEADER_LINKS.map(({ to, labelKey, Icon }) => (
                            <li key={to}>
                                <NavLink to={to} className={styles.link}>
                                    <Icon
                                        size={24}
                                        className={styles.icon}
                                        aria-hidden="true"
                                    />
                                    {t(labelKey)}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <p className={styles.phone}>
                    <PhoneCallIcon
                        size={28}
                        className={styles.icon}
                        aria-hidden="true"
                    />
                    {HEADER_PHONE}
                </p>
            </div>
        </div>
    )
}

export default BottomBar
