import { getProductPath } from '@/utils/paths'

import BannerTag from '../BannerTag/BannerTag'
import PriceCircle from '../PriceCircle/PriceCircle'
import ShopNowButton from '../ShopNowButton'

import styles from './PromoBanner.module.scss'

// Half-width banner of one product. `isDark` is the dark version; with `isImageFlush` the picture
// sits in the bottom right corner, otherwise it has the margin of the text.
const PromoBanner = ({
    tag,
    title,
    text,
    banner,
    currency,
    isDark = false,
    isImageFlush = false,
}) => {
    const { productId, image, price } = banner
    const className = [styles.banner, isDark && styles.isDark, isImageFlush && styles.isImageFlush]
        .filter(Boolean)
        .join(' ')

    return (
        <section aria-label={title} className={className}>
            <div className={styles.content}>
                <BannerTag tone={isDark ? 'warning' : 'info'}>{tag}</BannerTag>
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.text}>{text}</p>
                <ShopNowButton to={getProductPath(productId)} isOnDark={isDark} />
            </div>
            <div className={styles.figure}>
                <img
                    loading="lazy"
                    src={image}
                    alt=""
                    width={isImageFlush ? 312 : 240}
                    height={isImageFlush ? 305 : 240}
                />
                {price && (
                    <div className={styles.price}>
                        <PriceCircle
                            price={price}
                            currency={currency}
                            size="small"
                        />
                    </div>
                )}
            </div>
        </section>
    )
}

export default PromoBanner
