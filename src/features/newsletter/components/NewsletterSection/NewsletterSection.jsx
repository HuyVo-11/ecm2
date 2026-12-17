import { useTranslation } from 'react-i18next'

import BrandLogos from '../BrandLogos/BrandLogos'
import NewsletterForm from '../NewsletterForm/NewsletterForm'

import styles from './NewsletterSection.module.scss'

const NewsletterSection = () => {
    const { t } = useTranslation()

    return (
        <section aria-label={t('newsletter.title')} className={styles.section}>
            <div className={styles.inner}>
                <h2 className={styles.title}>{t('newsletter.title')}</h2>
                <p className={styles.text}>{t('newsletter.text')}</p>
                <NewsletterForm />
                <hr className={styles.line} />
                <BrandLogos />
            </div>
        </section>
    )
}

export default NewsletterSection
