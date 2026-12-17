import { CreditCardIcon } from '@phosphor-icons/react/CreditCard'
import { HeadphonesIcon } from '@phosphor-icons/react/Headphones'
import { PackageIcon } from '@phosphor-icons/react/Package'
import { TrophyIcon } from '@phosphor-icons/react/Trophy'
import { useTranslation } from 'react-i18next'

import styles from './ServiceStrip.module.scss'

const SERVICES = [
    { key: 'delivery', Icon: PackageIcon },
    { key: 'returns', Icon: TrophyIcon },
    { key: 'payment', Icon: CreditCardIcon },
    { key: 'support', Icon: HeadphonesIcon },
]

// What the store promises: delivery, returns, payment and support
const ServiceStrip = () => {
    const { t } = useTranslation()

    return (
        <section aria-label={t('promotions.services.label')}>
            <ul className={styles.strip}>
                {SERVICES.map(({ key, Icon }) => (
                    <li key={key} className={styles.service}>
                        <Icon
                            size={40}
                            className={styles.icon}
                            aria-hidden="true"
                        />
                        <div>
                            <h2 className={styles.title}>
                                {t(`promotions.services.${key}.title`)}
                            </h2>
                            <p className={styles.text}>{t(`promotions.services.${key}.text`)}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ServiceStrip
