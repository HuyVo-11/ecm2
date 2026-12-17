import { useTranslation } from 'react-i18next'

import { formatPercent } from '@/utils/formatNumber'
import { getCategoryPath } from '@/utils/paths'

import BannerSlot from '../BannerSlot'
import ShopNowButton from '../ShopNowButton'

import styles from './ElectronicsBanner.module.scss'

const ElectronicsBanner = () => {
    const { t, i18n } = useTranslation()
    const getTitle = (rate) =>
        t('promotions.electronics.title', { percent: formatPercent(rate, i18n.language) })

    return (
        <BannerSlot bannerKeys={['electronics']} loadingClassName={styles.loading}>
            {({ electronics: { categorySlug, image, discountRate } }) => (
                <section aria-label={getTitle(discountRate)} className={styles.banner}>
                    <div className={styles.content}>
                        <p className={styles.label}>{t('promotions.electronics.label')}</p>
                        <h2 className={styles.title}>{getTitle(discountRate)}</h2>
                        <p className={styles.text}>{t('promotions.electronics.text')}</p>
                        <p className={styles.deadline}>
                            {t('promotions.electronics.endsIn')}
                            <strong className={styles.date}>
                                {t('promotions.electronics.endDate')}
                            </strong>
                        </p>
                        <ShopNowButton to={getCategoryPath(categorySlug)} size="large" />
                    </div>
                    <img
                        loading="lazy"
                        src={image}
                        alt=""
                        width="312"
                        height="428"
                        className={styles.image}
                    />
                </section>
            )}
        </BannerSlot>
    )
}

export default ElectronicsBanner
