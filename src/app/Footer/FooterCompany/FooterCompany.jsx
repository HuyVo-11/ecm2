import { useTranslation } from 'react-i18next'

import Logo from '@/components/Logo/Logo'

import { ADDRESS, EMAIL, SUPPORT_PHONE } from '../../contactInfo'

import styles from './FooterCompany.module.scss'

const FooterCompany = () => {
    const { t } = useTranslation()

    return (
        <div className={styles.company}>
            <Logo hasAccent />
            <div>
                <p className={styles.supportLabel}>{t('footer.customerSupport')}</p>
                <p className={styles.phone}>{SUPPORT_PHONE}</p>
            </div>
            <p className={styles.address}>{ADDRESS}</p>
            <p className={styles.email}>{EMAIL}</p>
        </div>
    )
}

export default FooterCompany
