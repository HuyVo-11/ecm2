import BannerSlot from '../BannerSlot'
import EarbudsBanner from '../EarbudsBanner/EarbudsBanner'
import SmartphoneBanner from '../SmartphoneBanner/SmartphoneBanner'

import styles from './AccessoriesBanners.module.scss'

// The two banners beside Computer Accessories
const AccessoriesBanners = () => {
    return (
        <BannerSlot bannerKeys={['earbuds', 'smartphones']} loadingClassName={styles.loading}>
            {({ earbuds, smartphones }, currency) => (
                <div className={styles.banners}>
                    {earbuds && <EarbudsBanner banner={earbuds} currency={currency} />}
                    {smartphones && <SmartphoneBanner banner={smartphones} />}
                </div>
            )}
        </BannerSlot>
    )
}

export default AccessoriesBanners
