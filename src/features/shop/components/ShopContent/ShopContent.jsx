import { useId, useState } from 'react'

import { useCategories } from '@/features/catalog'

import { useShopChoices } from '../../hooks/useShopChoices'
import { getActiveFilters } from '../../shopChoices'
import ShopFilters from '../ShopFilters/ShopFilters'
import ShopResults from '../ShopResults/ShopResults'
import ShopToolbar from '../ShopToolbar/ShopToolbar'
import UnknownCategory from '../UnknownCategory/UnknownCategory'

import styles from './ShopContent.module.scss'

// Filters, products and `banner`: the part shared by all products, a category and the search
const ShopContent = ({ banner }) => {
    const { choices, changeChoices, removeFilters } = useShopChoices()
    const { status, categories, reload } = useCategories()
    const [isFiltersOpen, setIsFiltersOpen] = useState(false)
    const filtersId = useId()
    const { category } = choices
    const isUnknownCategory =
        status === 'ready' && category !== null && !categories.some(({ slug }) => slug === category)

    if (isUnknownCategory) return <UnknownCategory />

    const activeFilters = getActiveFilters(choices)

    return (
        <div className={styles.content}>
            <ShopToolbar
                choices={choices}
                onChange={changeChoices}
                filterCount={activeFilters.length}
                filtersId={filtersId}
                isFiltersOpen={isFiltersOpen}
                onFiltersToggle={() => setIsFiltersOpen((prev) => !prev)}
            />
            <div
                id={filtersId}
                className={`${styles.filters} ${isFiltersOpen ? styles.isOpen : ''}`}
            >
                <ShopFilters
                    choices={choices}
                    onChange={changeChoices}
                    categoriesStatus={status}
                    categories={categories}
                    onCategoriesRetry={reload}
                />
            </div>
            <div className={styles.results}>
                <ShopResults
                    choices={choices}
                    activeFilters={activeFilters}
                    onChange={changeChoices}
                    onRemoveAll={removeFilters}
                />
            </div>
            <div className={styles.banner}>{banner}</div>
        </div>
    )
}

export default ShopContent
