import { useCallback, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import AsyncContent from '@/components/AsyncContent/AsyncContent'
import Button from '@/components/Button/Button'
import Pagination from '@/components/Pagination/Pagination'
import { ProductGrid } from '@/features/products'
import { useAsyncData } from '@/hooks/useAsyncData'

import { PRODUCTS_PER_PAGE } from '../../constants'
import { fetchShopProducts } from '../../api'
import { getRemoval } from '../../shopChoices'
import ActiveFilters from '../ActiveFilters/ActiveFilters'

import styles from './ShopResults.module.scss'

// The products of the choices, with the bar of active filters above and the pages below. While other
// products load, the old ones stay, dimmed.
const ShopResults = ({
    choices,
    activeFilters,
    onChange,
    onRemoveAll,
}) => {
    const { t } = useTranslation()
    const rootRef = useRef(null)
    const load = useCallback(() => fetchShopProducts(choices), [choices])
    const { status, data, isUpdating, reload } = useAsyncData(load)
    const pageCount = data ? Math.ceil(data.total / PRODUCTS_PER_PAGE) : 0
    // The page asked for shows at once, so quick clicks on an arrow add up
    const page = isUpdating ? Math.min(choices.page, pageCount) : data?.page

    // The button used disappears: keep keyboard users here, without moving the view
    const keepFocus = () => rootRef.current.focus({ preventScroll: true })

    const handleRemove = (filter) => {
        onChange(getRemoval(choices, filter))
        keepFocus()
    }

    const handleRemoveAll = () => {
        onRemoveAll()
        keepFocus()
    }

    const handlePageChange = (nextPage) => {
        if (nextPage === page) return

        // Before the view moves: this also saves the position that "back" returns to
        onChange({ page: nextPage })
        keepFocus()
        rootRef.current.scrollIntoView()
    }

    return (
        <section
            ref={rootRef}
            tabIndex={-1}
            aria-label={t('products.title')}
            className={styles.results}
        >
            <ActiveFilters
                filters={activeFilters}
                total={data?.total}
                isUpdating={isUpdating}
                onRemove={handleRemove}
            />
            {/* Products, pages or the empty state: all of them dimmed while they are outdated */}
            <div
                aria-busy={isUpdating}
                className={`${styles.content} ${isUpdating ? styles.isUpdating : ''}`}
            >
                <AsyncContent
                    status={status}
                    isEmpty={data?.total === 0}
                    errorMessage={t('products.loadError')}
                    emptyMessage={t('shop.empty')}
                    emptyAction={
                        <Button onClick={handleRemoveAll}>{t('shop.removeAll')}</Button>
                    }
                    onRetry={reload}
                    loadingClassName={styles.loading}
                >
                    {() => (
                        <div className={styles.page}>
                            <ProductGrid products={data.products} currency={data.currency} />
                            <Pagination
                                page={page}
                                pageCount={pageCount}
                                onChange={handlePageChange}
                            />
                        </div>
                    )}
                </AsyncContent>
            </div>
        </section>
    )
}

export default ShopResults
