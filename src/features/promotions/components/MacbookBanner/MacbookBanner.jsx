import { useTranslation } from 'react-i18next'

import { formatPrice } from '@/utils/formatPrice'
import { getProductPath } from '@/utils/paths'

import BannerSlot from '../BannerSlot'
import BannerTag from '../BannerTag/BannerTag'
import PriceCircle from '../PriceCircle/PriceCircle'
import ShopNowButton from '../ShopNowButton'

import styles from './MacbookBanner.module.scss'

// Sets its own width: it is a little wider than the page container
const MacbookBanner = () => {
    const { t } = useTranslation()

    return (
        <div className={styles.wrapper}>
            <BannerSlot bannerKeys={['macbook']} loadingClassName={styles.loading}>
                {({ macbook: { productId, image, price, saving } }, currency) => (
                    <section aria-label={t('promotions.macbook.title')} className={styles.banner}>
                        <div className={styles.content}>
                            <BannerTag>
                                {t('promotions.macbook.tag', {
                                    amount: formatPrice(saving, currency, { hasCents: true }),
                                })}
                            </BannerTag>
                            <h2 className={styles.title}>{t('promotions.macbook.title')}</h2>
                            <p className={styles.text}>{t('promotions.macbook.text')}</p>
                            <ShopNowButton to={getProductPath(productId)} size="large" />
                        </div>
                        <div className={styles.figure}>
                            <img
                                loading="lazy"
                                src={image}
                                alt=""
                                width="536"
                                height="424"
                            />
                            <div className={styles.price}>
                                <PriceCircle
                                    price={price}
                                    currency={currency}
                                    size="large"
                                />
                            </div>
                        </div>
                    </section>
                )}
            </BannerSlot>
        </div>
    )
}

export default MacbookBanner
