import { useTranslation } from 'react-i18next'

import { CategoryCarousel } from '@/features/catalog'
import { LatestNews } from '@/features/news'
import { NewsletterSection } from '@/features/newsletter'
import {
    BestDeals,
    ComputerAccessories,
    FeaturedProducts,
    ProductLists,
} from '@/features/products'
import {
    AccessoriesBanners,
    BannersProvider,
    ElectronicsBanner,
    HeroSection,
    MacbookBanner,
    PromoBanners,
    ServiceStrip,
} from '@/features/promotions'

import styles from './HomePage.module.scss'

const HomePage = () => {
    const { t } = useTranslation()

    return (
        <div className={styles.page}>
            <h1 className={styles.hiddenTitle}>{t('home.title')}</h1>
            <BannersProvider>
                <div className={styles.group}>
                    <div className={styles.top}>
                        <HeroSection />
                        <ServiceStrip />
                    </div>
                    <BestDeals />
                    <CategoryCarousel />
                    <FeaturedProducts aside={<ElectronicsBanner />} />
                    <PromoBanners />
                    <ComputerAccessories aside={<AccessoriesBanners />} />
                </div>
                <MacbookBanner />
            </BannersProvider>
            <div className={styles.group}>
                <ProductLists />
            </div>
            {/* Two backgrounds over the full width, one right below the other */}
            <div>
                <LatestNews />
                <NewsletterSection />
            </div>
        </div>
    )
}

export default HomePage
