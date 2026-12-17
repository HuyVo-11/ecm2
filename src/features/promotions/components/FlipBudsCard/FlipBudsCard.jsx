import { useTranslation } from 'react-i18next'

import PriceTag from '@/components/PriceTag/PriceTag'
import { getProductPath } from '@/utils/paths'

import ShopNowButton from '../ShopNowButton'

import styles from './FlipBudsCard.module.scss'

const FlipBudsCard = ({ banner, currency }) => {
    const { t } = useTranslation()
    const { productId, image, price } = banner

    return (
        <section aria-label={t('promotions.flipbuds.title')} className={styles.card}>
            <img
                src={image}
                alt=""
                width="160"
                height="160"
                className={styles.image}
            />
            <div className={styles.content}>
                <h2 className={styles.title}>{t('promotions.flipbuds.title')}</h2>
                <p className={styles.price}>
                    <PriceTag
                        price={price}
                        currency={currency}
                        variant="large"
                        hasCurrencyCode
                    />
                </p>
                <ShopNowButton to={getProductPath(productId)} />
            </div>
        </section>
    )
}

export default FlipBudsCard
