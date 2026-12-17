import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import Carousel from '@/components/Carousel/Carousel'
import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchHeroSlides } from '../../api'
import HeroSlide from '../HeroSlide/HeroSlide'

import styles from './HeroSlider.module.scss'

const HeroSlider = () => {
    const { t } = useTranslation()
    const { status, data, reload } = useAsyncData(fetchHeroSlides)

    return (
        <section aria-label={t('promotions.hero.label')} className={styles.slider}>
            <AsyncContent
                status={status}
                isEmpty={!data?.slides.length}
                errorMessage={t('promotions.hero.loadError')}
                emptyMessage={t('promotions.hero.empty')}
                onRetry={reload}
            >
                {() => (
                    <Carousel
                        label={t('promotions.hero.label')}
                        items={data.slides.map((slide, index) => ({
                            key: slide.key,
                            label: t(`promotions.${slide.key}.title`),
                            content: (
                                <HeroSlide
                                    slide={slide}
                                    currency={data.currency}
                                    isFirst={index === 0}
                                />
                            ),
                        }))}
                        controls="dots"
                        trackClassName={styles.track}
                        dotsClassName={styles.dots}
                    />
                )}
            </AsyncContent>
        </section>
    )
}

export default HeroSlider
