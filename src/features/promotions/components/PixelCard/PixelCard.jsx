import { useTranslation } from 'react-i18next'

import { formatPercent } from '@/utils/formatNumber'
import { getProductPath } from '@/utils/paths'

import BannerTag from '../BannerTag/BannerTag'
import ShopNowButton from '../ShopNowButton'

import styles from './PixelCard.module.scss'

const PixelCard = ({ banner }) => {
    const { t, i18n } = useTranslation()
    const { productId, image, discountRate } = banner

    return (
        <section aria-label={t('promotions.pixel.title')} className={styles.card}>
            <div className={styles.content}>
                <p className={styles.label}>{t('promotions.summerSales')}</p>
                <h2 className={styles.title}>{t('promotions.pixel.title')}</h2>
                <ShopNowButton to={getProductPath(productId)} isOnDark />
            </div>
            <img
                src={image}
                alt=""
                width="236"
                height="201"
                className={styles.image}
            />
            <div className={styles.tag}>
                <BannerTag tone="warning" size="large">
                    {t('promotions.pixel.tag', {
                        percent: formatPercent(discountRate, i18n.language),
                    })}
                </BannerTag>
            </div>
        </section>
    )
}

export default PixelCard
