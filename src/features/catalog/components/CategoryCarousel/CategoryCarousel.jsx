import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import Carousel from '@/components/Carousel/Carousel'
import SectionHeader from '@/components/SectionHeader/SectionHeader'
import { useAsyncData } from '@/hooks/useAsyncData'

import { fetchShowcaseCategories } from '../../api'
import CategoryCard from '../CategoryCard/CategoryCard'

import styles from './CategoryCarousel.module.scss'

// Categories with a picture, in a row moved with arrows
const CategoryCarousel = () => {
    const { t } = useTranslation()
    const { status, data, reload } = useAsyncData(fetchShowcaseCategories)
    const title = t('catalog.showcaseTitle')

    const getItem = ({ slug, image }) => {
        const name = t([`catalog.showcase.${slug}`, 'catalog.fallback.category'])

        return {
            key: slug,
            label: name,
            content: (
                <CategoryCard
                    slug={slug}
                    name={name}
                    image={image}
                />
            ),
        }
    }

    return (
        <section aria-label={title}>
            <SectionHeader title={title} isCentered />
            <AsyncContent
                status={status}
                isEmpty={!data?.length}
                errorMessage={t('catalog.loadError')}
                emptyMessage={t('catalog.empty')}
                onRetry={reload}
                loadingClassName={styles.loading}
            >
                {() => (
                    <Carousel
                        label={title}
                        items={data.map(getItem)}
                        controls="arrows"
                        trackClassName={styles.track}
                    />
                )}
            </AsyncContent>
        </section>
    )
}

export default CategoryCarousel
