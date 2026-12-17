import { useTranslation } from 'react-i18next'

import PriceTag from '@/components/PriceTag/PriceTag'
import { getProductPath } from '@/utils/paths'

import ShopNowButton from '../ShopNowButton'

import styles from './EarbudsBanner.module.scss'

const EarbudsBanner = ({ banner, currency }) => {
    const { t } = useTranslation()
    const { productId, image, price } = banner

    return (
        <section aria-label={t('promotions.earbuds.title')} className={styles.banner}>
            <div className={styles.figure}>
                <img
                    loading="lazy"
                    src={image}
                    alt=""
                    width="156"
                    height="156"
                    className={styles.image}
                />
            </div>
            <div>
                <h2 className={styles.title}>{t('promotions.earbuds.title')}</h2>
                <p className={styles.text}>{t('promotions.earbuds.text')}</p>
                <p className={styles.price}>
                    {t('promotions.earbuds.onlyFor')}
                    <PriceTag
                        price={price}
                        currency={currency}
                        variant="boxed"
                        hasCurrencyCode
                    />
                </p>
            </div>
            <ShopNowButton
                to={getProductPath(productId)}
                size="large"
                isFullWidth
            />
        </section>
    )
}

export default EarbudsBanner
