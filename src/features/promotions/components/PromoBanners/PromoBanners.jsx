import { useTranslation } from 'react-i18next'

import BannerSlot from '../BannerSlot'
import PromoBanner from '../PromoBanner/PromoBanner'

import styles from './PromoBanners.module.scss'

const PromoBanners = () => {
    const { t } = useTranslation()

    return (
        <BannerSlot bannerKeys={['homepod', 'xiaomi']} loadingClassName={styles.loading}>
            {({ homepod, xiaomi }, currency) => (
                <div className={styles.banners}>
                    {homepod && (
                        <PromoBanner
                            tag={t('promotions.homepod.tag')}
                            title={t('promotions.homepod.title')}
                            text={t('promotions.homepod.text')}
                            banner={homepod}
                            currency={currency}
                        />
                    )}
                    {xiaomi && (
                        <PromoBanner
                            tag={t('promotions.xiaomi.tag')}
                            title={t('promotions.xiaomi.title')}
                            text={t('promotions.xiaomi.text')}
                            banner={xiaomi}
                            currency={currency}
                            isDark
                            isImageFlush
                        />
                    )}
                </div>
            )}
        </BannerSlot>
    )
}

export default PromoBanners
