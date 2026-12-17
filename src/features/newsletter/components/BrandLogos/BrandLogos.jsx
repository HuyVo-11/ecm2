import amazon from '@/assets/brands/amazon.svg'
import google from '@/assets/brands/google.svg'
import philips from '@/assets/brands/philips.svg'
import samsung from '@/assets/brands/samsung.svg'
import toshiba from '@/assets/brands/toshiba.svg'

import styles from './BrandLogos.module.scss'

const LOGOS = [google, amazon, philips, toshiba, samsung]

// Decorative row of white brand logos, for dark backgrounds
const BrandLogos = () => {
    return (
        <div className={styles.logos}>
            {LOGOS.map((logo) => (
                <img
                    key={logo}
                    loading="lazy"
                    src={logo}
                    alt=""
                    width="72"
                    height="72"
                />
            ))}
        </div>
    )
}

export default BrandLogos
