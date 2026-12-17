import { Trans, useTranslation } from 'react-i18next'

import { formatPercent } from '@/utils/formatNumber'
import { getCategoryPath } from '@/utils/paths'

import BannerTag from '../BannerTag/BannerTag'
import ShopNowButton from '../ShopNowButton'

import styles from './SmartphoneBanner.module.scss'

const SmartphoneBanner = ({ banner }) => {
    const { t, i18n } = useTranslation()
    const title = t('promotions.smartphones.title', {
        percent: formatPercent(banner.discountRate, i18n.language),
    })

    return (
        <section aria-label={title} className={styles.banner}>
            <BannerTag tone="translucent">{t('promotions.summerSales')}</BannerTag>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.text}>
                <Trans
                    t={t}
                    i18nKey="promotions.smartphones.text"
                    components={{ highlight: <span className={styles.highlight} /> }}
                />
            </p>
            <ShopNowButton
                to={getCategoryPath(banner.categorySlug)}
                variant="secondary"
                size="large"
                isFullWidth
            />
        </section>
    )
}

export default SmartphoneBanner
