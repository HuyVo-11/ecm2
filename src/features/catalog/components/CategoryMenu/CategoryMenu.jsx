import { CaretRightIcon } from '@phosphor-icons/react/CaretRight'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

import LoadState from '@/components/LoadState/LoadState'
import MenuLink from '@/components/MenuLink/MenuLink'
import { getCategoryPath } from '@/utils/paths'

import { CATEGORY_PANEL_SWITCH_DELAY_MS } from '../../constants'
import { usePointedSlug } from '../../hooks/usePointedSlug'
import CategoryPanel from '../CategoryPanel/CategoryPanel'

import styles from './CategoryMenu.module.scss'

// Category links of the categories popup. The category pointed at, at first the one with featured
// data, opens its side panel; both are desktop only, in CSS. Takes the result of `useCategories`.
const CategoryMenu = ({ status, categories, onRetry }) => {
    const { t } = useTranslation()
    const { pointedSlug, pointAt, cancelPoint } = usePointedSlug()
    const rootRef = useRef(null)
    const activeSlug = pointedSlug ?? categories.find(({ featured }) => featured)?.slug
    const isPanelOpen = categories.some(({ slug, featured }) => slug === activeSlug && featured)

    const handleRetry = () => {
        onRetry()
        // The focused button disappears: keep keyboard users in the popup
        rootRef.current.focus()
    }

    return (
        <div
            ref={rootRef}
            tabIndex={-1}
            className={styles.categoryMenu}
        >
            {status !== 'ready' && (
                <LoadState
                    status={status}
                    errorMessage={t('catalog.loadError')}
                    onRetry={handleRetry}
                />
            )}
            {status === 'ready' && categories.length === 0 && (
                <p className={styles.empty}>{t('catalog.empty')}</p>
            )}
            {categories.length > 0 && (
                <ul>
                    {categories.map(({ slug, featured }) => {
                        const isActive = slug === activeSlug
                        const hasOpenPanel = isActive && Boolean(featured)

                        return (
                            <li key={slug}>
                                <MenuLink
                                    to={getCategoryPath(slug)}
                                    isHighlighted={isActive}
                                    onMouseEnter={() =>
                                        pointAt(
                                            slug,
                                            isPanelOpen ? CATEGORY_PANEL_SWITCH_DELAY_MS : 0,
                                        )
                                    }
                                    onMouseLeave={cancelPoint}
                                    onFocus={() => pointAt(slug)}
                                >
                                    <span className={styles.name}>
                                        {t([
                                            `catalog.categories.${slug}`,
                                            'catalog.fallback.category',
                                        ])}
                                    </span>
                                    {hasOpenPanel && (
                                        <CaretRightIcon
                                            size={12}
                                            weight="bold"
                                            className={styles.caret}
                                            aria-hidden="true"
                                        />
                                    )}
                                </MenuLink>
                                {/* Right after its link, so Tab goes from the category into its
                                    panel */}
                                {hasOpenPanel && <CategoryPanel slug={slug} featured={featured} />}
                            </li>
                        )
                    })}
                </ul>
            )}
        </div>
    )
}

export default CategoryMenu
