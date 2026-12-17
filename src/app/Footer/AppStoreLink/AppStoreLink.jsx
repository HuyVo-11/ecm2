import { useTranslation } from 'react-i18next'

import styles from './AppStoreLink.module.scss'

const AppStoreLink = ({ name, href, Icon }) => {
    const { t } = useTranslation()

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
        >
            <Icon
                size={32}
                className={styles.icon}
                aria-hidden="true"
            />
            <span className={styles.texts}>
                <span className={styles.hint}>{t('footer.getItNow')}</span>{' '}
                <span className={styles.name}>{name}</span>
            </span>
        </a>
    )
}

export default AppStoreLink
