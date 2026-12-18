import { useTranslation } from 'react-i18next'

import TagList from '@/components/TagList/TagList'
import { POPULAR_TAGS } from '@/constants'

import BrandFilter from '../BrandFilter'
import CategoryFilter from '../CategoryFilter'
import FilterBlock from '../FilterBlock/FilterBlock'
import PriceFilter from '../PriceFilter/PriceFilter'

import styles from './ShopFilters.module.scss'

// `onChange` gets the choices that change
const ShopFilters = ({
    choices,
    onChange,
    categoriesStatus,
    categories,
    onCategoriesRetry,
}) => {
    const { t } = useTranslation()
    const { category, min, max, brands, tag } = choices

    return (
        <div className={styles.filters}>
            <FilterBlock title={t('shop.categoryTitle')}>
                <CategoryFilter
                    status={categoriesStatus}
                    categories={categories}
                    onRetry={onCategoriesRetry}
                    currentSlug={category}
                    onChange={(slug) => onChange({ category: slug })}
                />
            </FilterBlock>
            <FilterBlock title={t('shop.price.title')}>
                <PriceFilter
                    min={min}
                    max={max}
                    onChange={onChange}
                />
            </FilterBlock>
            <FilterBlock title={t('shop.brandsTitle')}>
                <BrandFilter
                    chosenBrands={brands}
                    onChange={(nextBrands) => onChange({ brands: nextBrands })}
                />
            </FilterBlock>
            <FilterBlock title={t('shop.tagsTitle')}>
                <TagList
                    tags={POPULAR_TAGS}
                    currentTag={tag}
                    onToggle={(nextTag) => onChange({ tag: nextTag === tag ? null : nextTag })}
                />
            </FilterBlock>
        </div>
    )
}

export default ShopFilters
