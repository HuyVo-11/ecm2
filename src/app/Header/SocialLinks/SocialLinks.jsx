import { useTranslation } from 'react-i18next'

import { SOCIAL_LINKS } from '../socialLinks'

import styles from './SocialLinks.module.scss'

const SocialLinks = () => {
    const { t } = useTranslation()

    return (
        <div className={styles.social}>
            <p>{t('header.followUs')}</p>
            <ul className={styles.list}>
                {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                    <li key={name}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            className={styles.link}
                        >
                            <Icon
                                size={16}
                                weight="fill"
                                aria-hidden="true"
                            />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default SocialLinks
