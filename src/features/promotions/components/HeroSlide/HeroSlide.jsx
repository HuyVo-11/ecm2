import { useTranslation } from 'react-i18next'

import { formatPrice } from '@/utils/formatPrice'
import { getProductPath } from '@/utils/paths'

import PriceCircle from '../PriceCircle/PriceCircle'
import ShopNowButton from '../ShopNowButton'

import styles from './HeroSlide.module.scss'

// One slide of the hero; its texts are in the locale files, by key. Only the picture of the first
// slide loads at once.
const HeroSlide = ({ slide, currency, isFirst }) => {
    const { t } = useTranslation()
    const { key, productId, image, price, saving } = slide

    return (
        <div className={styles.slide}>
            <div className={styles.content}>
                <p className={styles.tag}>
                    {t(`promotions.${key}.tag`, {
                        amount: saving && formatPrice(saving, currency, { hasCents: true }),
                    })}
                </p>
                <h2 className={styles.title}>{t(`promotions.${key}.title`)}</h2>
                <p className={styles.text}>{t(`promotions.${key}.text`)}</p>
                <ShopNowButton to={getProductPath(productId)} size="large" />
            </div>
            <div className={styles.figure}>
                <img
                    loading={isFirst ? 'eager' : 'lazy'}
                    src={image}
                    alt=""
                    width="368"
                    height="408"
                    className={styles.image}
                />
                {price && (
                    <div className={styles.price}>
                        <PriceCircle price={price} currency={currency} />
                    </div>
                )}
            </div>
        </div>
    )
}

export default HeroSlide
