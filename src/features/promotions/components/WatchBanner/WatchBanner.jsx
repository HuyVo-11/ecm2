import { AppleLogoIcon } from '@phosphor-icons/react/AppleLogo'
import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight'
import { useTranslation } from 'react-i18next'

import Button from '@/components/Button/Button'
import PriceTag from '@/components/PriceTag/PriceTag'
import { AddToCartButton } from '@/features/cart'
import { getProductPath } from '@/utils/paths'

import BannerSlot from '../BannerSlot'

import styles from './WatchBanner.module.scss'

const WatchBanner = () => {
    const { t } = useTranslation()

    return (
        <BannerSlot bannerKeys={['watch']} loadingClassName={styles.loading}>
            {({ watch: { productId, name, image, price } }, currency) => (
                <section aria-label={name} className={styles.banner}>
                    <img
                        loading="lazy"
                        src={image}
                        alt=""
                        width="180"
                        height="164"
                        className={styles.image}
                    />
                    <div className={styles.content}>
                        <div>
                            <h2 className={styles.title}>
                                <AppleLogoIcon
                                    size={32}
                                    weight="fill"
                                    aria-hidden="true"
                                />
                                {t('promotions.watch.title')}
                            </h2>
                            <p className={styles.series}>{t('promotions.watch.series')}</p>
                        </div>
                        <p className={styles.text}>{t('promotions.watch.text')}</p>
                        <p className={styles.price}>
                            {t('promotions.earbuds.onlyFor')}
                            <PriceTag
                                price={price}
                                currency={currency}
                                variant="highlighted"
                                hasCurrencyCode
                            />
                        </p>
                    </div>
                    <div className={styles.actions}>
                        <AddToCartButton
                            product={{ id: productId, name, image, price }}
                            isIconFirst
                        />
                        <Button
                            variant="outlinedStrong"
                            isFullWidth
                            to={getProductPath(productId)}
                            aria-label={t('promotions.watch.viewDetailsOf', { name })}
                        >
                            {t('promotions.watch.viewDetails')}
                            <ArrowRightIcon size={20} aria-hidden="true" />
                        </Button>
                    </div>
                </section>
            )}
        </BannerSlot>
    )
}

export default WatchBanner
