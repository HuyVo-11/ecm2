import { CaretRightIcon } from '@phosphor-icons/react/CaretRight'
import { HouseIcon } from '@phosphor-icons/react/House'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import styles from './Breadcrumb.module.scss'

// Way from the home page to the current one. `steps` is a list of { label, to } after home; the last
// one is the current page and not a link.
const Breadcrumb = ({ steps }) => {
    const { t } = useTranslation()
    const links = steps.slice(0, -1)
    const currentStep = steps.at(-1)

    return (
        <nav aria-label={t('breadcrumb.label')} className={styles.breadcrumb}>
            <ol className={styles.steps}>
                <li className={styles.step}>
                    <Link to="/" className={styles.link}>
                        <HouseIcon size={20} aria-hidden="true" />
                        {t('home.title')}
                    </Link>
                </li>
                {links.map(({ label, to }) => (
                    <li key={to} className={styles.step}>
                        <CaretRightIcon
                            size={12}
                            className={styles.arrow}
                            aria-hidden="true"
                        />
                        <Link to={to} className={styles.link}>
                            {label}
                        </Link>
                    </li>
                ))}
                <li className={styles.step}>
                    <CaretRightIcon
                        size={12}
                        className={styles.arrow}
                        aria-hidden="true"
                    />
                    <span aria-current="page" className={styles.current}>
                        {currentStep.label}
                    </span>
                </li>
            </ol>
        </nav>
    )
}

export default Breadcrumb
