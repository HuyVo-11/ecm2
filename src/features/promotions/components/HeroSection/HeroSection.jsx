import HeroCards from '../HeroCards/HeroCards'
import HeroSlider from '../HeroSlider/HeroSlider'

import styles from './HeroSection.module.scss'

// Top of the home page: the slider and two banners
const HeroSection = () => {
    return (
        <div className={styles.hero}>
            <HeroSlider />
            <HeroCards />
        </div>
    )
}

export default HeroSection
