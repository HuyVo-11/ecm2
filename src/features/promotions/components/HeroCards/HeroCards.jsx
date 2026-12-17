import BannerSlot from '../BannerSlot'
import FlipBudsCard from '../FlipBudsCard/FlipBudsCard'
import PixelCard from '../PixelCard/PixelCard'

import styles from './HeroCards.module.scss'

// The two banners beside the hero slider
const HeroCards = () => {
    return (
        <BannerSlot bannerKeys={['pixel', 'flipbuds']} loadingClassName={styles.loading}>
            {({ pixel, flipbuds }, currency) => (
                <div className={styles.cards}>
                    {pixel && <PixelCard banner={pixel} />}
                    {flipbuds && <FlipBudsCard banner={flipbuds} currency={currency} />}
                </div>
            )}
        </BannerSlot>
    )
}

export default HeroCards
